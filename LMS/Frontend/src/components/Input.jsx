import { courseImages } from "../assets";
import { Link } from "react-router-dom";

export default function Input({
  title,
  subtitle,
  fields,
  buttonText,
  footerText,
  linkText,
  linkTo,
  onSubmit,
}) {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#F5F7F2] px-5 py-12 text-[#102A2A]">

      <div className="learnhub-dots absolute inset-0 -z-10 opacity-20" />

      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-[#65BFA8]/20 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-[#45A98F]/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-14 lg:grid-cols-2 lg:px-10">

        <section className="hidden lg:block">
        <Link
          to="/"
          aria-label="LearnHub home"
          className="flex shrink-0 items-center"
        >
          <img
            src={courseImages.logo}
            alt="LearnHub Logo"
            className="h-15 w-auto max-w-[180px] object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

          <p className="mb-4 text-4xl font-bold leading-tight text-[#102A2A]">
            Learn Skills.
            <br />
            <span className="text-[#45A98F]">
              Build Your Future.
            </span>
          </p>

          <p className="max-w-xl text-lg leading-8 text-[#647A72]">
            Access your learning space, discover expert-led courses,
            and continue building skills for your career.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#DDF3E9] text-[#247D68]">
                <i className="fa-solid fa-book-open text-lg" />
              </span>

              <span className="font-medium text-[#18332E]">
                Learn from expert instructors
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#DDF3E9] text-[#247D68]">
                <i className="fa-solid fa-certificate text-lg" />
              </span>

              <span className="font-medium text-[#18332E]">
                Build skills for your career
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#DDF3E9] text-[#247D68]">
                <i className="fa-solid fa-clock text-lg" />
              </span>

              <span className="font-medium text-[#18332E]">
                Learn anytime, anywhere
              </span>
            </div>

          </div>
        </section>

        <section className="mx-auto w-full max-w-[535px] rounded-[24px] border border-[#DCE7E1] bg-white p-7 shadow-xl shadow-[#102A2A]/5 sm:p-10">

          <Link
            to="/"
            className="mb-7 flex items-center justify-center gap-2 lg:hidden"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#102A2A] text-[#65BFA8]">
              <i className="fa-solid fa-graduation-cap" />
            </span>

            <span className="text-2xl font-bold text-[#102A2A]">
              Learn<span className="text-[#45A98F]">Hub</span>
            </span>
          </Link>

          <div className="text-center">

            <span className="mx-auto mb-5 grid h-[68px] w-[68px] place-items-center rounded-full bg-[#DDF3E9] text-2xl text-[#247D68]">
              <i className="fa-solid fa-lock" />
            </span>

            <h1 className="text-3xl font-bold text-[#102A2A]">
              {title}
            </h1>

            <p className="mt-3 text-[#647A72]">
              {subtitle}
            </p>

          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>

            {fields.map((field) => (
              <div key={field.name}>

                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-semibold text-[#18332E]"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  minLength={field.minLength}
                  autoComplete={field.autoComplete}
                  required={field.required !== false}
                  placeholder={field.placeholder}
                  className="h-[52px] w-full rounded-xl border border-[#DCE7E1] bg-[#F9FBF9] px-4 text-[#102A2A] outline-none transition placeholder:text-[#91A39B] focus:border-[#65BFA8] focus:ring-2 focus:ring-[#65BFA8]/20"
                />

              </div>
            ))}

            <button
              type="submit"
              className="h-[52px] w-full rounded-xl bg-[#65BFA8] font-semibold text-[#102A2A] shadow-lg shadow-[#65BFA8]/15 transition duration-300 hover:bg-[#45A98F] hover:shadow-xl"
            >
              {buttonText}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-[#647A72]">
            {footerText}{" "}
            <Link
              to={linkTo}
              className="font-semibold text-[#247D68] transition hover:text-[#102A2A]"
            >
              {linkText}
            </Link>
          </p>

          <Link
            to="/"
            className="mt-5 block text-center text-sm text-[#647A72] transition hover:text-[#247D68]"
          >
            <i className="fa-solid fa-arrow-left mr-2" />
            Back to Home
          </Link>

        </section>
      </div>
    </main>
  );
}
