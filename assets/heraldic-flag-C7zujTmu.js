var e=`import { HeraldicFlag } from "@/components/fantasy/heraldic-flag"

export default function HeraldicFlagDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      <HeraldicFlag label="Panji Menara Utara" primary="lapis" secondary="ink" division="bend" charge="star" />
      <HeraldicFlag label="Panji Penunggang Badai" primary="vermilion" charge="wing" chargeColor="vellum" wind={2} className="w-40" />
    </div>
  )
}
`;export{e as default};