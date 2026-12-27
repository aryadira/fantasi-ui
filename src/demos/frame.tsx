import { Button } from "@/components/fantasi/button"
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FrameTitle,
} from "@/components/fantasi/frame"

export default function FrameDemo() {
  return (
    <Frame className="max-w-md p-8">
      <FrameHeader>
        <FrameTitle>Kedai Naga Mabuk</FrameTitle>
        <FrameDescription>Buka dari senja sampai ayam berkokok</FrameDescription>
      </FrameHeader>
      <p>Kamar tersisa dua. Sup jamur gratis untuk siapa pun yang membawa kabar dari utara.</p>
      <FrameFooter>
        <Button>Sewa kamar</Button>
        <Button variant="ghost">Tanya kabar</Button>
      </FrameFooter>
    </Frame>
  )
}
