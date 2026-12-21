import { createHash } from 'node:crypto';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const page = '/TechSummit2027';
const directory = path.join(process.cwd(), '.visitor-data', page.slice(1));
const headers = { 'Cache-Control': 'no-store' };

async function countVisitors() {
  const entries = await readdir(directory);
  const unique_visitors = entries.filter(name => /^[a-f0-9]{64}$/.test(name)).length;
  return Response.json({ page, unique_visitors }, { headers });
}

function unavailable(error: unknown) {
  console.error('Summit visitor storage unavailable', error);
  return Response.json({ error: 'Visitor count unavailable' }, { status: 503, headers });
}

export async function GET() {
  try {
    return await countVisitors();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return Response.json({ page, unique_visitors: 0 }, { headers });
    }
    return unavailable(error);
  }
}

export async function POST(request: Request) {
  const id = request.headers.get('X-Visitor-Id');
  if (!id || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id)) {
    return Response.json({ error: 'Invalid visitor ID' }, { status: 400, headers });
  }

  const key = createHash('sha256').update(page + ':' + id.toLowerCase()).digest('hex');
  try {
    await mkdir(directory, { recursive: true });
    // Exclusive creation counts concurrent visits from the same browser only once.
    try {
      await writeFile(path.join(directory, key), '', { flag: 'wx' });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
    return await countVisitors();
  } catch (error) {
    return unavailable(error);
  }
}
