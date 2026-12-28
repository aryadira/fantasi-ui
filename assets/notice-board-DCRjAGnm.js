var e=`import * as React from "react"

import { Notice, NoticeBoard } from "@/components/fantasy/notice-board"

const jobs = [
  { title: "Kucing hilang", text: "Belang tiga, bisa bicara, suka berbohong soal makan malam.", reward: "15 emas", pin: "gold" },
  { title: "Cari pemain kecapi", text: "Yang lama diculik peri. Jam kerja fleksibel.", reward: "40 emas", pin: "lapis" },
  { title: "Tikus di gudang", text: "Tikusnya memakai baju zirah. Harap serius.", reward: "25 emas", pin: "vermilion" },
] as const

export default function NoticeBoardDemo() {
  const [taken, setTaken] = React.useState<string[]>([])

  return (
    <NoticeBoard title="Papan Pekerjaan">
      {jobs
        .filter((job) => !taken.includes(job.title))
        .map((job) => (
          <Notice key={job.title} title={job.title} pin={job.pin} footer={job.reward} takeLabel="Ambil" onTake={() => setTaken((list) => [...list, job.title])}>
            {job.text}
          </Notice>
        ))}
      <Notice title="Dilarang bernyanyi" pin="amethyst">
        Setelah lonceng kesepuluh. Terutama kamu, Bagas.
      </Notice>
    </NoticeBoard>
  )
}
`;export{e as default};