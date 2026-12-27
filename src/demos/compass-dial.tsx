import { CompassDial } from "@/components/fantasi/compass-dial"

const winds = ["Utara", "Timur laut", "Timur", "Tenggara", "Selatan", "Barat daya", "Barat", "Barat laut"]

export default function CompassDialDemo() {
  return (
    <CompassDial
      label="Arah angin"
      defaultValue={40}
      cardinals={["U", "T", "S", "B"]}
      formatValue={(degrees) => `${winds[Math.round(degrees / 45) % 8]}, ${degrees}°`}
    />
  )
}
