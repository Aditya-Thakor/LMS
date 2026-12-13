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
    <footer className="relative overflow-hidden border-t border-gray-200 bg-white text-black">

      <div className="relative mx-auto max-w-[1620px] px-6 pb-6 pt-6">

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-6">

          <div className="col-span-2">

            <Link
              to="/"
              aria-label="TUPIQ home"
              className="inline-flex items-center"
            >
              <img
                src={courseImages.logo}
                alt="TUPIQ Logo"
                className="h-15 w-auto max-w-[200px] object-contain mix-blend-multiply transition-transform"
              />
            </Link>

            <p className="mt-3 max-w-[430px] text-sm leading-7 text-gray-600">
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
                    className="grid h-11 w-11 place-items-center rounded-full border border-gray-200 bg-white text-black transition-all hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <i className={`fa-brands ${social.icon} text-lg`}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>

              <h3 className="text-base font-bold text-black">
                {column.title}
              </h3>

              <ul className="mt-5 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-600 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

            </nav>
          ))}

        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-gray-200 pt-7 sm:flex-row sm:items-center">

          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-primary">
              TUPIQ
            </span>
            . All rights reserved.
          </p>

          <p className="text-sm font-medium text-gray-600">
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
        className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-primary text-white transition-all hover:bg-primary-dark"
      >
        <i className="fa-solid fa-chevron-up"></i>
      </button>

    </footer>
  );
}
