import * as React from "react"

import { cn } from "@/lib/utils"

const ink = (pigment: string, amount: number) => `color-mix(in oklab, var(--${pigment}) ${amount}%, #05080c)`

/** The colors of the sky and of each layer, from far to near. */
const places = {
  peaks: { sky: [ink("lapis", 38), ink("amethyst", 62), ink("gold", 78)], layers: [ink("amethyst", 46), ink("lapis", 34), ink("verdigris", 24), ink("ink", 45)] },
  forest: { sky: [ink("verdigris", 30), ink("verdigris", 58), ink("gold", 62)], layers: [ink("verdigris", 48), ink("verdigris", 34), ink("verdigris", 20), ink("ink", 40)] },
  cavern: { sky: [ink("ink", 40), ink("vermilion", 26), ink("vermilion", 66)], layers: [ink("vermilion", 34), ink("wood", 34), ink("wood", 20), ink("ink", 30)] },
  hall: { sky: [ink("wood", 40), ink("wood", 58), ink("wood", 34)], layers: [ink("wood", 46), ink("wood", 30), ink("ink", 60), ink("ink", 35)] },
} as const

const trunk = (x: number, w: number, top: number) =>
  `M${x} 500C${x + w * 0.2} 380 ${x + w * 0.25} 200 ${x + w * 0.1} ${top}h${w * 0.75}C${x + w * 0.7} 200 ${x + w * 0.8} 380 ${x + w * 1.25} 500Z`

function Layer({ depth, fill, d, className }: { depth: number; fill: string; d: string; className?: string }) {
  return (
    <path
      d={d}
      fill={fill}
      className={cn("transition-transform duration-500 ease-out motion-reduce:transition-none", className)}
      style={{ transform: `translate(calc(var(--tilt-x, 0) * ${-depth}px), calc(var(--tilt-y, 0) * ${-depth * 0.4}px))` }}
    />
  )
}

/** Bends one painting toward the light of each realm. */
const grades: Record<string, string> = {
  manuscript: "sepia-[0.35] saturate-[0.9]",
  epic: "sepia-[0.18] saturate-[0.75] brightness-90",
  grim: "saturate-[0.45] brightness-[0.62] contrast-110",
}

/** Finds the realm around an element, so a night-time scene can restate it. */
function useRealm(ref: React.RefObject<HTMLElement | null>) {
  const [realm, setRealm] = React.useState<string>()
  React.useLayoutEffect(() => {
    const read = () => setRealm(ref.current?.parentElement?.closest<HTMLElement>("[data-realm]")?.dataset.realm)
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-realm"] })
    return () => observer.disconnect()
  }, [ref])
  return realm
}

/**
 * A backdrop for game screens: a drawn `place`, or your own painting through
 * `image`. It shifts with the pointer when
 * it has onPointerMove={gleam}. The scene is always dark, so everything on it
 * uses the dark side of the realm.
 */
function Scene({
  place = "peaks",
  image,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { place?: keyof typeof places; image?: string }) {
  const id = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const realm = useRealm(root)
  const { sky, layers } = places[place]
  const [a, b, c, d] = layers

  return (
    <div ref={root} data-slot="fantasy-scene" data-realm={realm} className={cn("dark @container relative text-foreground isolate overflow-hidden", className)} {...props}>
      {image ? (
        <>
          <img
            src={image}
            alt=""
            draggable={false}
            className={cn(
              "absolute inset-0 -z-10 size-full scale-[1.06] select-none object-cover object-(--scene-focus,50%_70%) transition-transform duration-500 ease-out motion-reduce:transition-none",
              grades[realm ?? ""]
            )}
            style={{ transform: "translate(calc(var(--tilt-x, 0) * -14px), calc(var(--tilt-y, 0) * -7px))" }}
          />
          <div aria-hidden className="absolute -inset-x-1/4 bottom-0 -z-10 h-1/2 origin-bottom animate-fantasy-sway bg-[radial-gradient(45%_40%_at_30%_75%,rgb(255_255_255/0.22),transparent),radial-gradient(40%_34%_at_72%_62%,rgb(255_255_255/0.16),transparent)] motion-reduce:animate-none" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,color-mix(in_oklab,var(--background)_70%,transparent),transparent_38%)]" />
        </>
      ) : null}
      {image ? null : <svg
        aria-hidden
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 -z-10 size-full scale-[1.04]"
      >
        <defs>
          <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[0]} />
            <stop offset="0.55" stopColor={sky[1]} />
            <stop offset="0.85" stopColor={sky[2]} />
          </linearGradient>
          <linearGradient id={`${id}mist`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[2]} stopOpacity="0" />
            <stop offset="1" stopColor={sky[2]} stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id={`${id}light`}>
            <stop offset="0" stopColor="var(--realm-glow)" stopOpacity="0.9" />
            <stop offset="0.25" stopColor="var(--realm-glow)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--realm-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1000" height="500" fill={`url(#${id}sky)`} />

        {place === "peaks" ? (
          <>
            {Array.from({ length: 46 }, (_, i) => (
              <circle key={i} cx={(i * 283) % 1000} cy={(i * 97) % 230} r={0.7 + (i % 3) * 0.5} fill="#fff" opacity={0.25 + (i % 5) * 0.14} />
            ))}
            <circle cx="850" cy="110" r="210" fill={`url(#${id}light)`} />
            <path d="M857 60a46 46 0 1 0 42 62 38 38 0 1 1-42-62Z" fill="color-mix(in oklab, var(--gold) 45%, white)" />
            <Layer depth={6} fill={a} d="M-40 500V330L70 240l60 50 90-130 80 100 60-40 110 120 90-90 100 80 90-150 110 130 80-60 160 120v160Z" />
            <Layer depth={6} fill="color-mix(in oklab, white 55%, transparent)" d="M220 160L244 190 234 187 226 197 217 188 208 199 195 196ZM750 180L778 213 767 210 758 221 748 211 738 223 727 218Z" />
            <rect y="230" width="1000" height="180" fill={`url(#${id}mist)`} />
            <Layer depth={13} fill={b} d="M-40 500V390l120-50 90 40 70-50 40 14v-60h-8v-16h10v-10h10v10h12v-10h10v10h10v16h-8v28h24v-68h-9v-20l22-34 22 34v20h-9v72h26v-40h-8v-15h9v-9h9v9h11v-9h9v9h9v15h-8v70l70 28 110-50 120 60 130-70 140 80 80-30v150Z" />
            <g fill="var(--gold)" opacity="0.9">
              <path d="M294 312h5v9h-5zM346 268h6v11h-6zM346 296h6v11h-6zM400 322h5v9h-5zM318 330h5v8h-5z" />
            </g>
            <rect y="320" width="1000" height="140" fill={`url(#${id}mist)`} />
            <Layer depth={22} fill={c} d="M-40 500v-70c60-10 90-34 150-26s110 34 190 26 120-40 210-36 120 38 210 30 130-44 200-38 90 24 140 26v88Z" />
          </>
        ) : null}

        {place === "forest" ? (
          <>
            <circle cx="520" cy="200" r="330" fill={`url(#${id}light)`} />
            <Layer depth={5} fill={a} d={[40, 150, 235, 330, 420, 560, 640, 730, 830, 930].map((x, i) => trunk(x, 22 + (i % 3) * 7, -20)).join("")} />
            <g fill="var(--gold)" opacity="0.13" className="animate-fantasy-glow motion-reduce:animate-none">
              <path d="M430-20h70L330 500H180ZM560-20h50L600 500H470ZM690-20h60l80 520H690Z" />
            </g>
            <rect y="200" width="1000" height="260" fill={`url(#${id}mist)`} />
            <Layer depth={12} fill={b} d={`${[-20, 210, 690, 880].map((x, i) => trunk(x, 52 + (i % 2) * 14, -20)).join("")}M-40 500v-60c150-34 260 10 420 4s300-46 660-14v70Z`} />
            <Layer depth={24} fill={c} d={`${trunk(-60, 130, -20)}${trunk(930, 140, -20)}M-40-20h1080v60c-60 44-110 8-160 30s-80-26-130-10-70-34-130-26-90 30-150 6-110 26-170 4-90 34-150 16-110 34-190-10Z`} />
          </>
        ) : null}

        {place === "cavern" ? (
          <>
            <ellipse cx="500" cy="430" rx="560" ry="260" fill={`url(#${id}light)`} className="animate-fantasy-glow motion-reduce:animate-none" />
            <Layer depth={6} fill={a} d="M-40-20h1080v170l-50 60-40-90-60 40-30-70-70 130-50-140-90 30-60-50-80 60-60-40-70 160-50-140-70 40-50-60-70 120-60-50-40 80-40-30Z" />
            <Layer depth={12} fill={b} d="M-40 500V120l60 60 40 130 60 50 30 80 150 20 90-30 120 30 130-24 110 26 120-36 60-90 40-40 60-130 50-70v404Z" />
            <path d="M210 470c80-14 130 8 200 0s110-16 190-4 110-6 190 2l40 32H180Z" fill="var(--vermilion)" />
            <path d="M260 476c60-10 110 6 170 0s90-10 150-2 90-4 150 0l20 10H250Z" fill="var(--gold)" className="animate-fantasy-glow motion-reduce:animate-none" />
            <Layer depth={24} fill={c} d="M-40 500V250l70 110 50 20 60 90 110 30ZM1040 500V230l-60 120-60 30-50 90-130 30ZM-40-20h400l-60 40-30 80-40-60-60 20-40 100-50-110-40 40-30-40ZM1040-20H640l60 30 30 90 40-70 70 30 30 90 50-110 60 40Z" />
          </>
        ) : null}

        {place === "hall" ? (
          <>
            <g stroke="#000" strokeOpacity="0.22" strokeWidth="2">
              {Array.from({ length: 9 }, (_, row) => (
                <path key={row} fill="none" d={`M0 ${row * 46}h1000${Array.from({ length: 11 }, (_, i) => `M${i * 100 + (row % 2) * 50} ${row * 46}v46`).join("")}`} />
              ))}
            </g>
            <path d="M420 330V150c0-90 160-90 160 0v180Z" fill="color-mix(in oklab, var(--lapis) 55%, white)" />
            <path d="M420 330V150c0-90 160-90 160 0v180ZM500 84v246M420 190h160M420 260h160" fill="none" stroke={c} strokeWidth="9" />
            <path d="M420 330 260 500h480L580 330Z" fill="color-mix(in oklab, var(--lapis) 40%, white)" opacity="0.16" />
            {[170, 830].map((x) => (
              <g key={x}>
                <circle cx={x} cy="190" r="150" fill={`url(#${id}light)`} className="animate-fantasy-glow motion-reduce:animate-none" />
                <path d={`M${x - 7} 214h14l-4 60h-6Z`} fill={c} />
                <path d={`M${x} 160c4 16 18 22 18 38 0 12-8 20-18 20s-18-8-18-20c0-12 8-16 18-38Z`} fill="var(--gold)" className="origin-bottom animate-fantasy-flame [transform-box:fill-box] motion-reduce:animate-none" />
              </g>
            ))}
            <path d="M-40 420h1080v80H-40Z" fill={b} />
            <Layer depth={18} fill={d} d="M-40-20h110v30l-14 14v400l22 30v50H-40ZM1040-20H930v30l14 14v400l-22 30v50h118ZM-40-20h1080v24H-40Z" />
          </>
        ) : null}

        {place === "hall" ? null : (
          <Layer depth={32} fill={d} d="M-40 520v-46c40-6 60-20 90-10l10-22 8 20c60-4 120 22 200 20l12-18 6 16c160 8 260 6 420 0l8-22 10 20c70-4 110-24 170-20l10-24 10 22c40-6 70 0 126 12v72Z" />
        )}
      </svg>}
      {image ? null : <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_100%_at_50%_45%,transparent_45%,rgb(0_0_0/0.55))]" />}
      {children}
    </div>
  )
}

export { Scene }
