import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({
  palette,
  children,
  className = '',
}: {
  palette: Palette;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]"
      />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Project title art. Graphics use the project's actual workflow or supplied photo. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const color = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      {project.motif === 'oil' ? (
        <img
          alt=""
          src="/assets/lemon.webp"
          className="absolute inset-0 h-full w-full object-cover object-[50%_49%] [mask-image:linear-gradient(to_bottom,black_18%,transparent_90%)]"
        />
      ) : (
        <svg className="absolute inset-x-0 top-0 h-[75%] w-full" viewBox="0 0 500 300" aria-hidden>
          {project.motif === 'transfer' ? (
            <g stroke={color} fill="none">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <ellipse
                  key={i}
                  cx="300"
                  cy="127"
                  rx={90 + i * 18}
                  ry={34 + i * 9}
                  opacity={0.72 - i * 0.065}
                  transform="rotate(-26 300 127)"
                />
              ))}
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  d="M160 126 365 57 299 191 247 137Z"
                  opacity={0.19 - i * 0.035}
                  transform={'translate(' + -i * 21 + ' ' + i * 14 + ')'}
                />
              ))}
              <path d="M160 126 365 57 299 191 247 137Z" fill="#9be3ff" />
              <path d="M160 126 365 57 247 137Z" fill="white" />
              <path d="M247 137 365 57 218 129 229 174Z" fill="#1366bf" />
              <path d="M247 137 229 174 268 158Z" fill="#51bfff" />
            </g>
          ) : (
            <g stroke={color} fill="none" strokeWidth="1" transform="translate(0 12)">
              {Array.from({ length: 18 }, (_, n) => (
                <path key={n} d={'M50 ' + (98 + n * 6) + 'H458 M' + (70 + n * 22) + ' 55V226'} opacity=".12" />
              ))}
              {[
                4, 9, 6, 10, 8, 12, 15, 11, 14, 19, 13, 18, 21, 19, 24, 25, 20, 28, 25, 33, 29, 35, 38, 29, 37, 43, 41, 48,
              ].map((v, i) => (
                <circle
                  key={i}
                  cx={77 + i * 13}
                  cy={213 - v * 3.5}
                  r={(i % 4) + 2.5}
                  fill={i % 5 === 0 ? 'white' : color}
                  opacity={0.45 + (i % 3) * 0.22}
                  stroke="none"
                />
              ))}
              <path d="M64 213 444 56" stroke="white" strokeWidth="2.5" />
              <path d="M64 213 444 56V95L64 235Z" fill={color} opacity=".15" />
            </g>
          )}
        </svg>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/5" />
    </PosterBackdrop>
  );
}

export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 43 30" className="h-[1.12em] w-auto" aria-hidden>
        <path fill="#ff2946" d="M0 0H20V6H7V24H14V18H11V12H20V30H0Z" />
        <path fill="#f4f1ec" fillRule="evenodd" d="M24 0H42V19H30V30H24ZM30 6V13H36V6Z" />
      </svg>
      <span className="font-sans text-[0.58em] font-bold tracking-[0.32em] text-bone/85">SERIES</span>
    </span>
  );
}
