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

/**
 * Helper method to build dots on the fret board
 * 
 * @param x: the x location for the fretboard dot
 * @param z: the z location for the fretboard dot
 * 
 * @returns a circular pearl dot mesh object
 */
function Dot({ x, z }: { x: number; z: number }) {
  return <mesh position={[x, 0.102, z]}>
          <cylinderGeometry args={[0.025, 0.025, 0.004]}></cylinderGeometry>
          <meshStandardMaterial color="#EDEAF7" />
        </mesh>
}

export function Fretboard() {
  //Setup the base variables to be used in fretboard
  const scaleLength = 6.5
  const nut = 0
  const neckLength = 4
  const stringRadius = 0.005

  //Build out the frets
  const neckSpots = Array.from({ length:15 }, (_, i) => i + 1)
  const frets = neckSpots.map(i => {
    const fretSpot = fretX(i, scaleLength)
    return <mesh key={i} position={[fretSpot, 0.105, 0]}> 
      <boxGeometry args={[0.02, 0.02, 0.55]} />
      <meshStandardMaterial color="silver" />
    </mesh>
  })

  //Build out the strings
  const stringSpots = Array.from({ length:6 }, (_, i) => i)
  const strings = stringSpots.map(i => {
    return <mesh key={i} rotation={[0, 0, Math.PI / 2]} position={[nut + neckLength / 2, 0.12, -0.22 + i * 0.088]}>
      <cylinderGeometry args={[stringRadius, stringRadius, neckLength]} />
      <meshStandardMaterial color="silver" />
    </mesh>
  })

  //Dots on the fretboard
  const dotFrets = [3, 5, 7, 9, 12]
  const dots = dotFrets.map(i => {

    const fret1 = fretX(i - 1, scaleLength)
    const fret2 = fretX(i, scaleLength)
    const dotPosition = (fret1 + fret2) / 2

    if (i === 12) {
      return <group key={i}>
        <Dot x = {dotPosition} z = {0.1} /> 
        <Dot x = {dotPosition} z = {-0.1} /> 
      </group>
    } else {
      return <Dot key={i} x = {dotPosition} z = {0} />
    }
  })

  return <group>
    <mesh position={[nut + neckLength / 2, 0, 0]}>
      <boxGeometry args={[neckLength, 0.2, 0.55]} />
      <meshStandardMaterial color="#3B2620" />
    </mesh>
    {frets}
    {strings}
    {dots}
  </group>
}
