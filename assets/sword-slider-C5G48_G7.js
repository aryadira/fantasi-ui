var e=`import { SwordSlider } from "@/components/fantasy/sword-slider"

export default function SwordSliderDemo() {
  return (
    <div className="grid w-full max-w-lg gap-8">
      <SwordSlider label="Keberanian" defaultValue={62} formatValue={(value) => \`\${value}%\`} />
      <SwordSlider
        label="Tingkat kesulitan"
        defaultValue={1}
        max={4}
        formatValue={(value) => ["Santai", "Wajar", "Berat", "Kejam", "Nyaris mustahil"][value]}
      />
    </div>
  )
}
`;export{e as default};