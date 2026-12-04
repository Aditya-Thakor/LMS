import { Link } from "react-router-dom";

export default function Input({ title, subtitle, fields, buttonText, footerText, linkText, linkTo, onSubmit }) {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#111827] px-5 py-12 text-white">
      <div className="learnhub-dots absolute inset-0 -z-10 opacity-40" />
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-[#f00046]/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-14 lg:grid-cols-2 lg:px-10">
        <section className="hidden lg:block">
          <Link to="/" className="mb-10 inline-flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-xl bg-[#f00046] text-3xl text-white"><i className="fa-solid fa-graduation-cap" /></span>
            <span><span className="block text-4xl font-bold">LearnHub</span><span className="text-sm text-gray-400">Learn. Grow. Achieve.</span></span>
          </Link>
          <p className="mb-4 text-4xl font-bold leading-tight">Learn Skills.<br /><span className="text-[#ff315f]">Build Your Future.</span></p>
          <p className="max-w-xl text-lg leading-8 text-gray-300">Access your learning space, discover expert-led courses, and continue building skills for your career.</p>
        </section>

        <section className="learnhub-glass mx-auto w-full max-w-[535px] rounded-[24px] p-7 sm:p-10">
          <Link to="/" className="mb-7 flex items-center justify-center gap-2 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#f00046]"><i className="fa-solid fa-graduation-cap" /></span>
            <span className="text-2xl font-bold">Learn<span className="text-[#ff315f]">Hub</span></span>
          </Link>
          <div className="text-center">
            <span className="mx-auto mb-5 grid h-[68px] w-[68px] place-items-center rounded-full bg-[#f00046] text-2xl shadow-lg shadow-red-950/40"><i className="fa-solid fa-lock" /></span>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-3 text-gray-400">{subtitle}</p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="mb-2 block text-sm font-semibold text-gray-100">{field.label}</label>
                <input id={field.name} name={field.name} type={field.type} minLength={field.minLength} autoComplete={field.autoComplete} required={field.required !== false} placeholder={field.placeholder} className="h-[52px] w-full rounded-xl border border-white/20 bg-white/[0.07] px-4 text-white outline-none transition placeholder:text-gray-400 focus:border-[#f00046] focus:ring-2 focus:ring-[#f00046]/20" />
              </div>
            ))}
            <button type="submit" className="h-[52px] w-full rounded-xl bg-[#f00046] font-semibold text-white shadow-lg shadow-red-950/20 hover:bg-[#cf003d]">{buttonText}</button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">{footerText} <Link to={linkTo} className="font-semibold text-white hover:text-[#ff315f]">{linkText}</Link></p>
          <Link to="/" className="mt-5 block text-center text-sm text-gray-400 hover:text-white"><i className="fa-solid fa-arrow-left mr-2" />Back to Home</Link>
        </section>
      </div>
    </main>
  );
}
