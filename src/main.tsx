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

import { App } from "./site/app"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
