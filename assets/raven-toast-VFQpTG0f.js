var e=`import { Button } from "@/components/fantasy/button"
import { RavenToastProvider, useRavenToast, type RavenMessage } from "@/components/fantasy/raven-toast"

const letters: RavenMessage[] = [
  { title: "Kabar dari utara", description: "Salju turun lebih awal. Kirim selimut, bukan pasukan." },
  { title: "Utangmu jatuh tempo", description: "Kurcaci tidak menerima alasan.", tone: "gold", action: { label: "Bayar 40 emas", onClick: () => {} } },
  { title: "Sihirmu berhasil", description: "Katak itu sekarang kepala desa.", tone: "verdigris" },
]

function Sender() {
  const send = useRavenToast()

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onClick={() => send(letters[0])}>Panggil gagak</Button>
      <Button variant="outline" onClick={() => send(letters[1])}>Tagihan</Button>
      <Button variant="outline" onClick={() => send(letters[2])}>Kabar baik</Button>
    </div>
  )
}

export default function RavenToastDemo() {
  return (
    <RavenToastProvider closeLabel="Buang surat" label="Surat masuk">
      <Sender />
    </RavenToastProvider>
  )
}
`;export{e as default};