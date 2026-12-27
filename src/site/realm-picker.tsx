import { Divider } from "@/components/fantasi/divider"
import { Frame, FrameDescription, FrameTitle } from "@/components/fantasi/frame"
import { Potion } from "@/components/fantasi/potion"
import { RarityBadge } from "@/components/fantasi/rarity-badge"
import { playSfx } from "@/lib/fantasi-sfx"
import { cn } from "@/lib/utils"
import realms from "../../scripts/realms.json"

export { realms }

/** Each card is drawn in its own realm, whatever the page is using. */
export function RealmPicker({
  value,
  onValueChange,
}: {
  value: string
  onValueChange: (id: string) => void
}) {
  return (
    <fieldset className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <legend className="sr-only">Pilih tema</legend>
      {realms.map((realm) => {
        const selected = value === realm.id
        return (
          <label
            key={realm.id}
            data-realm={realm.id}
            className={cn(
              "flex cursor-pointer flex-col bg-background p-5 text-foreground outline-2 outline-offset-4 outline-transparent has-focus-visible:outline-ring",
              selected && "outline-metal-ink"
            )}
          >
            <input
              type="radio"
              name="realm"
              value={realm.id}
              checked={selected}
              onChange={(event) => {
                playSfx("complete", event.currentTarget)
                onValueChange(realm.id)
              }}
              className="sr-only"
            />
            <Frame className="flex flex-1 flex-col items-center p-7 text-center">
              <Potion aria-hidden label={realm.title} value={62} tone="mana" className="w-16" />
              <FrameTitle className="mt-4">{realm.title}</FrameTitle>
              <Divider className="my-3" />
              <FrameDescription className="mb-5 leading-snug">{realm.description}</FrameDescription>
              <RarityBadge rarity="legendary" className={cn("mt-auto", !selected && "invisible")}>
                Dipakai
              </RarityBadge>
            </Frame>
          </label>
        )
      })}
    </fieldset>
  )
}
