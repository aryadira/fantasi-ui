import { MilestonePagination } from "@/components/fantasi/milestone-pagination"

export default function MilestonePaginationDemo() {
  return <MilestonePagination label="Halaman catatan" count={12} defaultPage={5} previousLabel="Sebelumnya" nextLabel="Berikutnya" />
}
