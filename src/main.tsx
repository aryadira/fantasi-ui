import "@fontsource/grenze/400.css"
import "@fontsource/grenze/400-italic.css"
import "@fontsource/grenze/600.css"
import "@fontsource/grenze/700.css"
import "@fontsource-variable/grenze-gotisch"
import "@fontsource/uncial-antiqua"
import "@fontsource-variable/alegreya"
import "@fontsource/philosopher/400.css"
import "@fontsource/philosopher/700.css"
import "@fontsource-variable/nunito"
import "@fontsource/metamorphous"
import "@fontsource/spectral/400.css"
import "@fontsource/spectral/400-italic.css"
import "@fontsource/spectral/600.css"
import "./index.css"

import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

const query = new URLSearchParams(location.search)
const root = createRoot(document.getElementById("root")!)

if (import.meta.env.DEV && query.has("sheet")) {
  document.documentElement.dataset.realm = query.get("realm") ?? "manuscript"
  document.documentElement.classList.toggle("dark", query.get("mode") !== "light")
  const { Sheet } = await import("./site/sheet")
  root.render(<Sheet query={query} />)
} else {
  const { App } = await import("./site/app")
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
