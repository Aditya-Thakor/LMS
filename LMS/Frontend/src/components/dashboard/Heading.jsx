export default function Heading({ title, subtitle }) {
  return (
    <div className="mb-7">
      <h1 className="text-2xl font-bold text-black md:text-3xl">
        {title}
      </h1>

      <p className="mt-1 text-sm text-gray-600">
        {subtitle}
      </p>
    </div>
  );
}
