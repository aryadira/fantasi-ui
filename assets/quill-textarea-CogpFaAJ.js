var e=`import { QuillTextarea } from "@/components/fantasy/quill-textarea"

export default function QuillTextareaDemo() {
  return (
    <QuillTextarea
      label="Surat untuk Ratu"
      hint="Merpati berangkat saat fajar."
      maxLength={160}
      defaultValue="Yang Mulia, naganya sudah kami temukan. Kabar baiknya, ia suka teh. "
      remainingLabel={(count) => (count ? \`Tinta tersisa \${count} huruf\` : "Tintanya habis")}
      className="max-w-lg"
    />
  )
}
`;export{e as default};