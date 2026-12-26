// TODO (you): build the fretboard here. Returns nothing until you do.
//
// Axes: the neck runs along +x with the nut at x = 0, strings spread along z,
// and the playing surface faces +y. Use scaleLength = 6.5 scene units; the
// camera and OrbitControls in App.tsx are aimed at the middle of that.
//
// TODO: the neck — one <mesh> with a <boxGeometry> and a
//       <meshStandardMaterial color="#3B2620" /> (rosewood).
// TODO: 15 frets — thin <boxGeometry> bars. Make an array of fret numbers
//       and .map() it to meshes, each at x = fretX(n, scaleLength).
//       Remember every item from .map() needs a key.
// TODO: 6 strings — thin <cylinderGeometry>. Cylinders stand along y by
//       default, so rotate them to lie along x.
// Later: inlay dots at frets 3, 5, 7, 9 and 12 (dots sit between frets).

import { fretX } from "../lib/fretX.ts"

export function Fretboard() {
  //Setup the base variables to be used in fretboard
  const scaleLength = 6.5
  const nut = 0
  const neckLength = 4
  const stringRadius = 0.005

  const neckSpots = Array.from({ length:15 }, (_, i) => i + 1)
  const frets = neckSpots.map(i => {
    const fretSpot = fretX(i, scaleLength)
    return <mesh key={i} position={[fretSpot, 0.105, 0]}> 
      <boxGeometry args={[0.02, 0.02, 0.55]} />
      <meshStandardMaterial color="silver" />
    </mesh>
  })

  const stringSpots = Array.from({ length:6 }, (_, i) => i)
  const strings = stringSpots.map(i => {
    return <mesh key={i} rotation={[0, 0, Math.PI / 2]} position={[nut + neckLength / 2, 0.12, -0.22 + i * 0.088]}>
      <cylinderGeometry args={[stringRadius, stringRadius, neckLength]} />
      <meshStandardMaterial color="silver" />
    </mesh>
  })

  return <group>
    <mesh position={[nut + neckLength / 2, 0, 0]}>
      <boxGeometry args={[neckLength, 0.2, 0.55]} />
      <meshStandardMaterial color="#3B2620" />
    </mesh>
    {frets}
    {strings}
  </group>
}
