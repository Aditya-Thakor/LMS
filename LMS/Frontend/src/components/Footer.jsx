import { courseImages } from "@/assets";
import { Link } from "react-router-dom";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Web Dev", href: "/courses/web-dev" },
      { label: "Data Science", href: "/courses/data-science" },
      { label: "Free Courses", href: "/courses/free" },
    ],
  },
  {
    title: "Teach",
    links: [
      { label: "Become Instructor", href: "/teach" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "fa-facebook",
  },
  {
    label: "X",
    href: "https://x.com",
    icon: "fa-x-twitter",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "fa-linkedin",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "fa-instagram",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#DCE7E1] bg-white font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#18332E]">

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#65BFA8]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1620px] px-6 pb-8 pt-14">

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-6">

          <div className="col-span-2">

            <Link
              to="/"
              aria-label="LearnHub home"
              className="inline-flex items-center"
            >
              <img
                src={courseImages.logo}
                alt="LearnHub Logo"
                className="h-14 w-auto max-w-[200px] object-contain transition-transform duration-300 hover:scale-105"
              />
            </Link>

            <p className="mt-5 max-w-[430px] text-sm leading-7 text-[#647A72]">
              A learning platform where students discover great courses
              and instructors share their expertise.
            </p>

            <ul className="mt-7 flex flex-wrap gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-[#DCE7E1] bg-[#F5F7F2] text-[#18332E] transition-all duration-300 hover:-translate-y-1 hover:border-[#65BFA8] hover:bg-[#65BFA8] hover:text-white"
                  >
                    <i className={`fa-brands ${social.icon} text-lg`}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>

              <h3 className="text-base font-bold text-[#18332E]">
                {column.title}
              </h3>

              <ul className="mt-5 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-[#647A72] transition-colors duration-300 hover:text-[#45A98F]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

            </nav>
          ))}

        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#DCE7E1] pt-7 sm:flex-row sm:items-center">

          <p className="text-sm text-[#647A72]">
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#287D68]">
              LearnHub
            </span>
            . All rights reserved.
          </p>

          <p className="text-sm font-medium text-[#647A72]">
            Learn Today. Lead Tomorrow.
          </p>

        </div>
      </div>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
        className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-[#65BFA8] text-[#102A2A] shadow-lg shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#45A98F]"
      >
        <i className="fa-solid fa-chevron-up"></i>
      </button>

    </footer>
  );
}
