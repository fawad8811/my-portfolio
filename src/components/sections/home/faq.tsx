import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-b border-zinc-200/70 bg-white px-4 py-14 dark:border-zinc-800/80 dark:bg-zinc-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            FAQ
          </h2>
          <p className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            A few quick answers before we talk.
          </p>
        </div>
        <div className="divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
          {faqs.map((item) => (
            <div key={item.question} className="py-4">
              <p className="font-medium text-zinc-900 dark:text-zinc-50">
                {item.question}
              </p>
              <p className="mt-1 text-zinc-600 dark:text-zinc-300">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

