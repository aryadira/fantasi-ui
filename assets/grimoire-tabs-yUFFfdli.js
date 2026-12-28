var e=`import {
  GrimoireTabs,
  GrimoireTabsContent,
  GrimoireTabsList,
  GrimoireTabsTrigger,
} from "@/components/fantasy/grimoire-tabs"

export default function GrimoireTabsDemo() {
  return (
    <GrimoireTabs defaultValue="api" className="max-w-lg">
      <GrimoireTabsList aria-label="Aliran sihir">
        <GrimoireTabsTrigger value="api" tone="vermilion">Api</GrimoireTabsTrigger>
        <GrimoireTabsTrigger value="hutan" tone="verdigris">Hutan</GrimoireTabsTrigger>
        <GrimoireTabsTrigger value="bintang" tone="lapis">Bintang</GrimoireTabsTrigger>
      </GrimoireTabsList>
      <GrimoireTabsContent value="api">
        <h4 className="font-display text-3xl font-semibold">Bola Api</h4>
        <p className="mt-1">Meledak dalam radius enam langkah. Jangan dirapal di dalam kedai.</p>
      </GrimoireTabsContent>
      <GrimoireTabsContent value="hutan">
        <h4 className="font-display text-3xl font-semibold">Akar Penjerat</h4>
        <p className="mt-1">Menahan langkah musuh selama tiga giliran. Tidak mempan di gurun.</p>
      </GrimoireTabsContent>
      <GrimoireTabsContent value="bintang">
        <h4 className="font-display text-3xl font-semibold">Peta Langit</h4>
        <p className="mt-1">Menunjukkan arah pulang, dari mana pun kamu tersesat.</p>
      </GrimoireTabsContent>
    </GrimoireTabs>
  )
}
`;export{e as default};