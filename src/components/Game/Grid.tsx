import React from 'react'
import { Line } from '@react-three/drei'
import { GRID_SIZE } from '@/game/constants'

export const Grid: React.FC = () => {
  const { WIDTH, DEPTH, HEIGHT } = GRID_SIZE

  const gridLines: [number, number, number][][] = []

  // X方向のライン（底面）
  for (let z = 0; z <= DEPTH; z++) {
    gridLines.push([
      [0, 0, z],
      [WIDTH, 0, z],
    ])
  }

  // Z方向のライン（底面）
  for (let x = 0; x <= WIDTH; x++) {
    gridLines.push([
      [x, 0, 0],
      [x, 0, DEPTH],
    ])
  }

  // 垂直ライン（4隅）
  gridLines.push(
    [
      [0, 0, 0],
      [0, HEIGHT, 0],
    ],
    [
      [WIDTH, 0, 0],
      [WIDTH, HEIGHT, 0],
    ],
    [
      [0, 0, DEPTH],
      [0, HEIGHT, DEPTH],
    ],
    [
      [WIDTH, 0, DEPTH],
      [WIDTH, HEIGHT, DEPTH],
    ]
  )

  // 上面のライン
  for (let z = 0; z <= DEPTH; z++) {
    gridLines.push([
      [0, HEIGHT, z],
      [WIDTH, HEIGHT, z],
    ])
  }

  for (let x = 0; x <= WIDTH; x++) {
    gridLines.push([
      [x, HEIGHT, 0],
      [x, HEIGHT, DEPTH],
    ])
  }

  return (
    <group position={[-WIDTH / 2, -HEIGHT / 2, -DEPTH / 2]}>
      {gridLines.map((points, index) => (
        <Line
          key={index}
          points={points}
          color="rgba(255, 255, 255, 0.1)"
          lineWidth={1}
        />
      ))}
    </group>
  )
}
