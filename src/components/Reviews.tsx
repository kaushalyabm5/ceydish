import { Quote, Star } from "lucide-react";

interface ReviewItem {
  id: string;
  quote: string;
  guest: string;
  origin: string;
  stayType: string;
  date: string;
  rating: number;
}

const reviews: ReviewItem[] = [
  {
    id: "review-1",
    quote:
      "Every detail felt deliberately calm. Waking up to soft light through the courtyard, sipping highland tea in complete silence—it is the first hotel in years where we truly forgot to check the time.",
    guest: "Claire & Thomas H.",
    origin: "London, UK",
    stayType: "Courtyard Suite • 4 Nights",
    date: "November 2026",
    rating: 5,
  },
  {
    id: "review-2",
    quote:
      "The architecture speaks softly and the hospitality is effortless. Nothing felt staged or rushed, from the botanical thermal ritual to the candlelit dinner under the open terrace.",
    guest: "Nadeesha Perera",
    origin: "Colombo, Sri Lanka",
    stayType: "Garden Pavilion • 2 Nights",
    date: "October 2026",
    rating: 5,
  },
  {
    id: "review-3",
    quote:
      "A rare balance of minimalist design and genuine warmth. The morning coastal drift at golden hour was unforgettable, and returning to a quiet, sunlit room felt like coming home.",
    guest: "Daniela Meyer",
    origin: "Zurich, Switzerland",
    stayType: "Horizon Suite • 5 Nights",
    date: "October 2026",
    rating: 5,
  },
  {
    id: "review-4",
    quote:
      "Impeccable taste without the stiffness of traditional luxury hotels. The staff somehow anticipated what we needed while giving us total space to unwind.",
    guest: "Marcus Lindqvist",
    origin: "Stockholm, Sweden",
    stayType: "Sanctuary Villa • 3 Nights",
    date: "September 2026",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="w-full relative z-10 bg-white px-6 py-24 text-neutral-900 transition-colors duration-300 sm:px-10 sm:py-32 lg:px-16 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Rating Summary */}
        <div className="flex flex-col justify-between gap-8 border-b border-neutral-200 pb-12 md:flex-row md:items-end dark:border-white/10">
          <div>
            <span className="text-xs font-normal tracking-[0.22em] text-neutral-500 uppercase dark:text-neutral-400">
              Reviews
            </span>
            <h2 className="mt-4 max-w-xl text-3xl leading-[1.12] font-light tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
              Words from those who slowed down with us.
            </h2>
          </div>

          {/* Minimalist Rating Pill */}
          <div className="flex items-center gap-5 self-start md:self-auto">
            <p className="text-4xl font-extralight tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
              4.9
            </p>
            <div className="border-l border-neutral-200 pl-5 dark:border-white/15">
              <div
                className="flex items-center gap-1 text-neutral-900 dark:text-amber-300"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-1.5 text-xs font-extralight tracking-wide text-neutral-500 dark:text-neutral-400">
                Based on 120+ guest stays
              </p>
            </div>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="group flex flex-col justify-between rounded-3xl border border-neutral-200/80 bg-[#f9f7f2] p-8 transition-all duration-300 hover:border-neutral-300 sm:p-10 dark:border-white/10 dark:bg-neutral-900/60 dark:hover:border-white/20"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="flex items-center gap-1 text-neutral-800 dark:text-amber-300"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>

                  <Quote className="h-5 w-5 text-neutral-300 transition-colors group-hover:text-neutral-400 dark:text-neutral-700 dark:group-hover:text-neutral-500" />
                </div>

                <p className="mt-6 text-sm leading-relaxed font-light tracking-wide text-neutral-700 sm:text-[15px] dark:text-neutral-200">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-2 border-t border-neutral-200/80 pt-5 sm:flex-row sm:items-end dark:border-white/10">
                <div>
                  <p className="text-sm font-normal tracking-wide text-neutral-900 dark:text-white">
                    {review.guest}
                  </p>
                  <p className="mt-0.5 text-xs font-extralight text-neutral-500 dark:text-neutral-400">
                    {review.origin}
                  </p>
                </div>

                <div className="text-xs font-extralight tracking-wide text-neutral-500 sm:text-right dark:text-neutral-400">
                  <p>{review.stayType}</p>
                  <p className="mt-0.5 text-neutral-400 dark:text-neutral-500">
                    {review.date}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}