var e=`import { Button } from "@/components/fantasy/button"
import {
  PortalDialog,
  PortalDialogClose,
  PortalDialogContent,
  PortalDialogDescription,
  PortalDialogFooter,
  PortalDialogTitle,
  PortalDialogTrigger,
} from "@/components/fantasy/portal-dialog"

export default function PortalDialogDemo() {
  return (
    <PortalDialog>
      <PortalDialogTrigger asChild>
        <Button size="lg">Buka gerbang</Button>
      </PortalDialogTrigger>
      <PortalDialogContent closeLabel="Tutup gerbang">
        <PortalDialogTitle>Masuk ke Dunia Bawah?</PortalDialogTitle>
        <PortalDialogDescription>
          Waktu di sana berjalan lebih lambat. Satu malam di dalam sama dengan satu musim panen di sini.
        </PortalDialogDescription>
        <PortalDialogFooter>
          <PortalDialogClose asChild>
            <Button variant="outline">Pulang saja</Button>
          </PortalDialogClose>
          <PortalDialogClose asChild>
            <Button>Melangkah masuk</Button>
          </PortalDialogClose>
        </PortalDialogFooter>
      </PortalDialogContent>
    </PortalDialog>
  )
}
`;export{e as default};