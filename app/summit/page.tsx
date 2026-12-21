import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown, ArrowUpRight, BookOpen, CalendarClock,
  Download, Mail, MapPin, Monitor, Phone, Ticket, Trophy,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Programme from "./Programme";
import styles from "./summit.module.css";

const title = "Inspire Tech Summit 2027 | Inspire Softech Group";
const description = "Join the fourth Inspire Tech Summit at IIT Madras Research Park, Chennai on 19 February and online on 20 February 2027. Explore research tracks, IGNITE pitches, awards and delegate passes.";
const images = ["/images/summit/globe.webp"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/summit" },
  openGraph: { title, description, url: "/summit", images },
  twitter: { card: "summary_large_image", title, description, images },
};

const email = "techsummitinspire@gmail.com";
const venueMap = "https://www.google.com/maps/search/?api=1&query=IIT+Madras+Research+Park+Chennai";
const enquiry = new URLSearchParams({
  subject: "Inspire Tech Summit 2027 – delegate pass",
  body: "Please send me the registration and payment details for a delegate pass.",
}).toString().replaceAll("+", "%20");
const highlights = [
  { icon: BookOpen, value: "9", label: "Research tracks", href: "#programme" },
  { icon: Trophy, value: "₹30,000", label: "Pitch prize pool", href: "#ignite-pitch" },
  { icon: Ticket, value: "₹599", label: "Delegate pass", href: "#registration" },
  { icon: CalendarClock, value: "12 Feb", label: "Registration closes", href: "#dates" },
];

const dates = [
  ["15 Jan", "Early bird registration closes"],
  ["31 Jan", "Abstracts and award nominations due"],
  ["5 Feb", "Acceptance notifications"],
  ["10 Feb", "Camera-ready papers due"],
  ["12 Feb", "Final registration closes"],
  ["15 Feb", "Pitch decks due"],
  ["19 Feb", "Day 1 at IIT Madras Research Park"],
  ["20 Feb", "Day 2 online"],
];

const fees = [
  {
    category: "Paper presentation",
    rows: [
      ["Online presenter", "750", "900", "25 / 30"],
      ["In person · Student", "1,250", "1,500", "50 / 60"],
      ["In person · Research scholar", "1,500", "1,800", "65 / 75"],
      ["In person · Academician", "1,750", "2,100", "70 / 85"],
      ["In person · Industry professional", "2,550", "3,000", "90 / 110"],
    ],
  },
  {
    category: "Pitch teams and passes",
    rows: [
      ["In-person pitch team", "999", "1,199"],
      ["Online pitch team", "599", "749"],
      ["Delegate (attendee) pass", "599", "599"],
    ],
  },
  {
    category: "Exhibition stalls",
    rows: [
      ["IT and technology", "7,500", "8,500"],
      ["IT and technology · Startup", "5,000", "5,500"],
      ["Food stall", "6,000", "6,500"],
    ],
  },
];

export default function SummitPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <Image className={styles.globe} src="/images/summit/globe.webp" width={762} height={334}
              alt="" unoptimized preload />
            <div className={styles.intro}>
              <p className={styles.kicker}>4th edition <span>•</span> Hybrid summit</p>
              <h1>Inspire Tech<br />Summit <span>2027</span></h1>
              <p className={styles.lead}>
                Present your research, pitch your startup or join as a delegate for two days with researchers, founders and industry leaders.
              </p>
              <div className={styles.when}>
                <p><MapPin aria-hidden /><span><strong>19 Feb 2027</strong> · IIT Madras Research Park, Chennai</span></p>
                <p><Monitor aria-hidden /><span><strong>20 Feb 2027</strong> · Online</span></p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#registration" className={styles.primary}>Delegate registration <ArrowDown size={18} aria-hidden /></a>
                <a href="/pdfs/inspire-tech-summit-2027.pdf" download className={styles.secondary}>
                  <Download size={18} aria-hidden /> Download brochure
                </a>
              </div>
            </div>
          </div>
        </section>

        <nav aria-label="Summit highlights" className={styles.highlights}>
          <div className={styles.wrap}>
            {highlights.map(({ icon: Icon, value, label, href }) => (
              <a href={href} key={label}>
                <Icon aria-hidden strokeWidth={1.6} />
                <span><strong>{value}</strong>{label}</span>
              </a>
            ))}
          </div>
        </nav>

        <div className={styles.wrap}>
          <Programme />
          <section id="dates" className={styles.section}>
            <p className={styles.kicker}>January &amp; February 2027</p>
            <h2>Important dates</h2>
            <ol className={styles.dates}>
              {dates.map(([date, event]) => (
                <li key={date}><strong>{date}</strong>{event}</li>
              ))}
            </ol>
          </section>
          <section id="registration" className={styles.section}>
            <p className={styles.kicker}>Register by 12 February 2027</p>
            <h2>Delegate registration</h2>
            <div className={styles.pass}>
              <div>
                <h3>Attendee pass · ₹599</h3>
                <p>Attending without presenting or pitching? Email the summit team for registration and payment instructions. An enquiry does not reserve a place.</p>
              </div>
              <a className={styles.primary} href={`mailto:${email}?${enquiry}`}>
                Enquire by email <Mail size={18} aria-hidden />
              </a>
            </div>
            <h3 className="mt-10">Registration fees</h3>
            <p>Early bird rates apply through 15 January. Regular rates apply through 12 February. International prices in US dollars show early bird / regular rates.</p>
            <a className={styles.link} href={`mailto:${email}?subject=Inspire%20Tech%20Summit%202027%20registration`}>
              <Mail aria-hidden size={18} className="shrink-0" /> Ask about papers, pitches, award nominations or stalls
            </a>
            {fees.map(({category, rows}) => (
              <table key={category} className={styles.fees}>
                <caption>{category}</caption>
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">Early bird</th>
                    <th scope="col">Regular</th>
                    {rows[0].length === 4 && <th scope="col">Intl. (US$)</th>}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([role, early, regular, international]) => (
                    <tr key={role}>
                      <th scope="row">{role}</th>
                      <td>₹{early}</td>
                      <td>₹{regular}</td>
                      {international && <td>{international}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
            <p><strong>Award nomination</strong> costs ₹3,000 or US$100. MoU partner institutions can nominate for free.</p>
            <p className="mt-3">In-person fees include lunch, high tea and an e-certificate. Online fees include an e-certificate. All fees are non-refundable.</p>
          </section>
          <section id="contact" className={styles.section}>
            <p className={styles.kicker}>Inspire Group Companies</p>
            <h2>Venue and contact</h2>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3>IIT Madras Research Park</h3>
                <p>MGR Film City Road, Kanagam, Tharamani,<br />Chennai – 600 113, India</p>
                <a className="mt-3 block w-fit" href={venueMap} target="_blank" rel="noopener noreferrer">
                  <span className={styles.link}>Get directions <ArrowUpRight aria-hidden size={18} /></span>
                  <Image className="mt-4 rounded-lg" src="/images/summit/venue-qr.png"
                    width={180} height={180} alt="Scan to open IIT Madras Research Park in Google Maps" unoptimized />
                  <span className="mt-2 block text-sm">Scan to open Google Maps</span>
                </a>
              </div>
              <div>
                <h3>Summit enquiries</h3>
                <a className={styles.link} href={`mailto:${email}`}><Mail aria-hidden size={18} />{email}</a>
                <a className={styles.link} href="tel:+919360505768"><Phone aria-hidden size={18} />+91 93605 05768</a>
                <a className={styles.link} href="tel:+918667493679"><Phone aria-hidden size={18} />+91 86674 93679</a>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
