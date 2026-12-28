/**
 * Where the painted artwork is loaded from. To host it yourself, copy the files
 * from https://github.com/aryadira/fantasy-ui/tree/main/public/art and change this.
 */
const ART = "https://aryadira.github.io/fantasy-ui/art"

export const art = (name: string) => `${ART}/${name}.webp`
