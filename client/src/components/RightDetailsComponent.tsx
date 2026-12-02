import { motion, useReducedMotion } from "framer-motion";
import { Countdown } from "@/components/Countdown";
import { Heart } from "lucide-react";
import { weddingData as WeddingDataType } from "@/data/weddingData";

interface RightDetailsComponentProps {
  weddingData: typeof WeddingDataType;
}

export function RightDetailsComponent({ weddingData }: RightDetailsComponentProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full lg:w-3/5 min-w-0 flex items-center justify-center bg-white px-4 py-8 sm:p-8 lg:pt-28 lg:pb-12">
      <motion.article
        aria-label="Our wedding invitation"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative w-full max-w-xl rounded-t-[5rem] rounded-b-3xl border border-[#d9bd89]/70 bg-gradient-to-b from-rose-50/60 via-white to-white p-6 text-center shadow-[0_16px_60px_-28px_rgba(106,48,59,0.22)] sm:rounded-t-[7rem] sm:p-10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-t-[4.5rem] rounded-b-2xl border border-[#d9bd89]/30 sm:inset-3 sm:rounded-t-[6.25rem]" />
        <div className="relative pt-3 sm:pt-1">
          <p lang="ar" dir="rtl" className="font-serif text-[1.65rem] sm:text-3xl leading-loose text-primary">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-stone-600">
            In the name of Allah, the Most Merciful,<br className="hidden sm:block" /> the Most Compassionate.
          </p>
          <div aria-hidden="true" className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c6a66a]" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#b79355]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c6a66a]" />
          </div>
          <p className="text-sm uppercase tracking-[0.18em] text-primary">You are warmly invited</p>
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.12] text-[#49313a]">
            <span className="block">{weddingData.groom.name}</span>
            <span aria-hidden="true" className="my-2 block font-script text-3xl font-normal text-[#b79355]">&amp;</span>
            <span className="sr-only">and</span>
            <span className="block">{weddingData.bride.name}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-sm text-base leading-relaxed text-stone-600">
            With gratitude to Allah and the love of our families, we invite you to share
            in the joy of our Nikkah and wedding, InshaAllah.
          </p>
          <div className="mt-6 grid grid-cols-2 divide-x divide-[#d9bd89]/50 overflow-hidden rounded-2xl border border-[#d9bd89]/50 bg-white/80">
            {[
              { label: "Nikkah", day: "20", weekday: "Sunday", href: "#nikkah", place: "Tirur" },
              { label: "Wedding", day: "21", weekday: "Monday", href: "#wedding", place: "Thamarassery" },
            ].map((event) => (
              <a key={event.label} href={event.href} className="group px-2 py-4 transition-colors hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary">
                <span className="block text-sm font-medium uppercase tracking-widest text-primary">{event.label}</span>
                <span className="mt-1 block font-display text-4xl leading-none text-[#49313a]">{event.day}</span>
                <span className="mt-1 block text-sm text-stone-700">December 2026</span>
                <span className="mt-2 block text-sm text-stone-600">{event.weekday} · 11 AM IST</span>
                <span className="mt-1 block text-sm text-primary underline decoration-primary/25 underline-offset-4 group-hover:decoration-primary">{event.place}</span>
              </a>
            ))}
          </div>
          <div className="mt-6">
            <p className="mb-3 text-sm text-stone-600">Counting the moments to our Nikkah</p>
            <Countdown targetDate={weddingData.wedding.date} />
          </div>
          <figure className="mt-6 rounded-2xl bg-[#f8f3f4] px-4 py-5 sm:px-6">
            <blockquote>
              <p lang="ar" dir="rtl" className="font-serif text-2xl leading-loose text-primary">
                وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
              </p>
              <p className="mx-auto mt-2 max-w-xs font-display text-xl italic leading-snug text-[#49313a]">
                &ldquo;And He has placed between you compassion and mercy.&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-3 text-sm text-stone-600">
              <a href="https://quran.com/ar-rum/21" target="_blank" rel="noopener noreferrer" className="inline-flex items-center underline decoration-primary/25 underline-offset-4 hover:text-primary">
                Surah Ar-Rum, 30:21 (excerpt)
              </a>
            </figcaption>
          </figure>
          <p className="mt-5 text-sm leading-relaxed text-stone-600">
            Your presence and duas would mean so much to us.
          </p>
          <Heart aria-hidden="true" className="mx-auto mt-3 h-4 w-4 fill-primary/10 text-primary" />
        </div>
      </motion.article>
    </div>
  );
}
