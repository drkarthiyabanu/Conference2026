import { metric } from '@vercel/functions';
import { createHash } from 'node:crypto';
import mongoose from 'mongoose';

export const runtime = 'nodejs';

const page = '/TechSummit2027';
const headers = { 'Cache-Control': 'no-store' };

const visitorSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    page: { type: String, required: true },
  },
  { collection: 'site_visitors', versionKey: false },
);

const SummitVisitor =
  mongoose.models.SummitVisitor ??
  mongoose.model('SummitVisitor', visitorSchema);

let connectionPromise: Promise<typeof mongoose> | undefined;

async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured');
  }

  if (mongoose.connection.readyState === 1) return;

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  }

  try {
    await connectionPromise;
  } catch (error) {
    connectionPromise = undefined;
    throw error;
  }
}

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
}

async function countVisitors() {
  await connectToDatabase();
  const unique_visitors = await SummitVisitor.countDocuments({ page }).exec();
  return Response.json({ page, unique_visitors }, { headers });
}

function unavailable(error: unknown) {
  console.error('Summit visitor database unavailable:', error);
  return Response.json({ error: 'Visitor count unavailable' }, { status: 503, headers });
}

function recordMetrics(method: 'GET' | 'POST', outcome: 'success' | 'invalid' | 'error', startedAt: number) {
  metric('summit.visits.requests', 1, { method, outcome });
  metric('summit.visits.duration_ms', performance.now() - startedAt, { method });
}

export async function GET() {
  const startedAt = performance.now();
  let outcome: 'success' | 'error' = 'error';

  try {
    const response = await countVisitors();
    outcome = 'success';
    return response;
  } catch (error) {
    return unavailable(error);
  } finally {
    recordMetrics('GET', outcome, startedAt);
  }
}

export async function POST(request: Request) {
  const startedAt = performance.now();
  let outcome: 'success' | 'invalid' | 'error' = 'error';
  const id = request.headers.get('X-Visitor-Id');

  if (!id || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id)) {
    outcome = 'invalid';
    recordMetrics('POST', outcome, startedAt);
    return Response.json({ error: 'Invalid visitor ID' }, { status: 400, headers });
  }

  const key = createHash('sha256').update(`${page}:${id.toLowerCase()}`).digest('hex');

  try {
    await connectToDatabase();
    try {
      await SummitVisitor.updateOne(
        { _id: key },
        { $setOnInsert: { page } },
        { upsert: true },
      ).exec();
    } catch (error) {
      if (!isDuplicateKeyError(error)) throw error;
    }

    const response = await countVisitors();
    outcome = 'success';
    return response;
  } catch (error) {
    return unavailable(error);
  } finally {
    recordMetrics('POST', outcome, startedAt);
  }
}
