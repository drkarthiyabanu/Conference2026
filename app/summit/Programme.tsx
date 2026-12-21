import Image from "next/image";
import { BookOpen, ChevronDown, MessagesSquare, Rocket, Store, Trophy } from "lucide-react";
import styles from "./summit.module.css";

const tracks = [
  "Artificial intelligence, machine learning & generative AI",
  "Data science, analytics & decision sciences",
  "Cybersecurity, cloud computing & blockchain",
  "IoT, Industry 4.0, robotics & automation",
  "Healthcare, medical technologies & bio-innovation",
  "Engineering, technology & applied sciences",
  "Management, business & entrepreneurship",
  "Education, skill development & digital learning",
  "Sustainable development & green technologies",
];

const sessions = [
  {
    title: "International conference",
    subtitle: "Call for papers",
    icon: BookOpen,
    image: "research",
    content: (
      <>
        <p>Present an original research paper, case study or review article in Chennai on Day 1 or online on Day 2. Submit your abstract by <strong>31 January 2027</strong>.</p>
        <h3>Research tracks</h3>
        <ol className="grid gap-x-8 gap-y-2 pl-6 list-decimal marker:text-amber-400 sm:grid-cols-2">
          {tracks.map(track => <li key={track}>{track}</li>)}
        </ol>
        <h3>Publication and recognition</h3>
        <p>Every submission receives peer review. The proceedings will have an ISBN, and each track has a best paper award. Selected papers may be recommended for journals or edited books.</p>
      </>
    ),
  },
  {
    title: "INSPIRE IGNITE",
    subtitle: "Startup pitch",
    icon: Rocket,
    image: "pitch",
    content: (
      <>
        <p>Students from any discipline at a recognised college or university and recent graduates can enter. Each college can send up to three teams of three members each.</p>
        <h3>What to pitch</h3>
        <p>Bring an idea, prototype, MVP, launched product, research with commercial potential or a social enterprise. Submit your deck of up to 15 slides by <strong>15 February 2027</strong>.</p>
        <p>You have seven minutes to pitch and three minutes for questions from founders, senior technologists and investors. The jury scores problem clarity, innovation, feasibility, and impact and business potential out of 25 points each.</p>
        <h3>₹30,000 prize pool</h3>
        <p>Each day, the winner receives ₹10,000 and a trophy, and the runner-up receives ₹5,000. There are also special recognition awards and internship opportunities across Inspire Softech Group companies. Pitch abstracts will appear in the proceedings.</p>
      </>
    ),
  },
  {
    title: "Panel discussion",
    subtitle: "Day 1 in Chennai",
    icon: MessagesSquare,
    image: "panel",
    content: <p>Join a moderated discussion with industry leaders, academics, startup founders and investors at IIT Madras Research Park. The organisers will announce the theme and panellists closer to the summit.</p>,
  },
  {
    title: "Global Excellence Awards",
    subtitle: "2027 nominations",
    icon: Trophy,
    image: "awards",
    content: (
      <>
        <p>Submit nominations by <strong>31 January 2027</strong>. The Awards Committee will confirm the final titles after evaluation.</p>
        <p><strong>Industry excellence</strong> — Industry Leader of the Year and Innovation Leader Award.</p>
        <p><strong>Institution excellence</strong> — Best Academician of the Year and Best Industry-Connected Institution.</p>
        <p><strong>Startup excellence</strong> — Best Startup / Entrepreneurial Innovation and Most Promising Startup.</p>
      </>
    ),
  },
  {
    title: "Exhibition stalls",
    subtitle: "Day 1 in Chennai",
    icon: Store,
    image: "exhibition",
    content: (
      <>
        <p>Companies, startups, edtech firms and institutions can showcase their products and services at IT and technology stalls. Food vendors can sell fast food, snacks, tea and coffee directly to visitors.</p>
        <p>Each stall includes a table, two chairs and two lunch passes.</p>
      </>
    ),
  },
];

export default function Programme() {
  return (
    <section id="programme" className={styles.section}>
      <p className={styles.kicker}>What’s on</p>
      <h2>Summit programme</h2>
      {sessions.map(({ title, subtitle, icon: Icon, image, content }, index) => (
        <details key={title} className={styles.session} open={index === 0}>
          <summary>
            <Icon aria-hidden size={23} className="text-amber-400" />
            <span className="flex-1">{title}</span>
            <span className="hidden text-sm font-normal text-slate-300 sm:block">{subtitle}</span>
            <ChevronDown aria-hidden size={20} />
          </summary>
          <div className="grid items-start gap-6 pb-7 lg:grid-cols-[2fr_3fr] lg:gap-10">
            <Image src={`/images/summit/${image}.webp`} width={762} height={334} unoptimized alt=""
              className="w-full rounded-xl" />
            <div className="space-y-4">{content}</div>
          </div>
        </details>
      ))}
    </section>
  );
}
