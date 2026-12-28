var e=`import { GemRadio } from "@/components/fantasy/gem-radio"

export default function GemRadioDemo() {
  return (
    <GemRadio
      label="Pilih inti tongkatmu"
      defaultValue="api"
      options={[
        { value: "api", label: "Batu bara abadi", hint: "Hangat, sesekali menggigit", tone: "vermilion" },
        { value: "laut", label: "Air mata paus", hint: "Asin tapi setia", tone: "lapis" },
        { value: "hutan", label: "Getah pohon tertua", hint: "Lambat, lalu tiba-tiba tidak", tone: "verdigris" },
        { value: "bulan", label: "Debu bulan", hint: "Persediaan habis sampai purnama", tone: "amethyst", disabled: true },
      ]}
    />
  )
}
`;export{e as default};