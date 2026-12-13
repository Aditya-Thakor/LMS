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
  error,
  loading = false,
}) {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-white px-5 py-12 text-black">

      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-14 lg:grid-cols-2 lg:px-10">

        <section className="hidden lg:block">
  
          <p className="mb-4 text-4xl font-bold leading-tight text-black">
            Learn Skills.
            <br />
            <span className="text-primary">
              Build Your Future.
            </span>
          </p>

          <p className="max-w-xl text-lg leading-8 text-gray-600">
            Access your learning space, discover expert-led courses,
            and continue building skills for your career.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <i className="fa-solid fa-book-open text-lg" />
              </span>

              <span className="font-medium text-black">
                Learn from expert instructors
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <i className="fa-solid fa-certificate text-lg" />
              </span>

              <span className="font-medium text-black">
                Build skills for your career
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <i className="fa-solid fa-clock text-lg" />
              </span>

              <span className="font-medium text-black">
                Learn anytime, anywhere
              </span>
            </div>

          </div>
        </section>

        <section className="mx-auto w-full max-w-[535px] rounded-[24px] border border-gray-200 bg-white p-7 sm:p-10">

          <Link
            to="/"
            className="mb-7 flex items-center justify-center gap-2 lg:hidden"
          >
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-black text-primary">
              <i className="fa-solid fa-graduation-cap" />
            </span>

            <span className="text-2xl font-bold text-black">
              TUP<span className="text-primary">IQ</span>
            </span>
          </Link>

          <div className="text-center">

            <span className="mx-auto mb-5 grid h-[68px] w-[68px] place-items-center rounded-full bg-primary/10 text-2xl text-primary">
              <i className="fa-solid fa-lock" />
            </span>

            <h1 className="text-3xl font-bold text-black">
              {title}
            </h1>

            <p className="mt-3 text-gray-600">
              {subtitle}
            </p>

          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>

            {error && (
              <p role="alert" className="text-center text-sm text-red-600">
                {error}
              </p>
            )}

            {fields.map((field) => (
              <div key={field.name}>

                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-semibold text-black"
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
                  className="h-[52px] w-full rounded-xl border border-gray-200 bg-white px-4 text-black outline-none transition placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="h-[52px] w-full rounded-xl disabled:opacity-60 bg-primary font-semibold text-white transition hover:bg-primary-dark"
            >
              {buttonText}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-gray-600">
            {footerText}{" "}
            <Link
              to={linkTo}
              className="font-semibold text-primary transition hover:text-black"
            >
              {linkText}
            </Link>
          </p>

          <Link
            to="/"
            className="mt-5 block text-center text-sm text-gray-600 transition hover:text-primary"
          >
            <i className="fa-solid fa-arrow-left mr-2" />
            Back to Home
          </Link>

        </section>
      </div>
    </main>
  );
}
