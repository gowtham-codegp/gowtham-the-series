import { motion } from 'framer-motion';
import { certifications } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

const lines = ['#ffd37b', '#72d7ee', '#f89884'];

export default function Achievements() {
  return (
    <>
      <SectionHeading kicker="Learning" title="Certifications" />
      <div className="gutter grid gap-5 sm:grid-cols-3">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.1, ease: EASE }}
          >
            <Tilt max={5} className="h-full rounded-2xl">
              <article
                className="relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-2xl bg-ink-2 p-6 ring-1 ring-white/10 lg:min-h-72 lg:p-8"
                style={{
                  color: lines[i % 3],
                  backgroundImage: 'radial-gradient(ellipse at top right,' + lines[i % 3] + '28,transparent 76%)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[.16em]">{cert.issuer}</span>
                  <svg className="w-12 shrink-0" viewBox="0 0 64 64" fill="none" stroke="currentColor" aria-hidden>
                    {Array.from({ length: 12 }, (_, n) => (
                      <ellipse key={n} cx="32" cy="32" rx="14" ry="29" transform={'rotate(' + n * 15 + ' 32 32)'} />
                    ))}
                    <path d="m25 32 5 5 9-11" strokeWidth="2.4" />
                  </svg>
                </div>
                <h3 className="mt-10 font-display text-[clamp(1.85rem,3vw,3rem)] leading-none text-bone">{cert.name}</h3>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </>
  );
}
