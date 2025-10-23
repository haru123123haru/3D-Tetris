import { useEffect, useRef } from 'react'
import { KeyBindings } from '@/types/game.types'
import { Vector3 } from '@/types/tetromino.types'

export interface ControlCallbacks {
  onMoveLeft: () => void
  onMoveRight: () => void
  onMoveForward: () => void
  onMoveBackward: () => void
  onRotateX: () => void
  onRotateXReverse: () => void
  onRotateY: () => void
  onRotateYReverse: () => void
  onRotateZ: () => void
  onRotateZReverse: () => void
  onHardDrop: () => void
  onHold: () => void
  onPause: () => void
  onRestart: () => void
}

export const useControls = (keyBindings: KeyBindings, callbacks: ControlCallbacks, enabled: boolean = true) => {
  const pressedKeys = useRef<Set<string>>(new Set())
  const lastMoveTime = useRef<{ [key: string]: number }>({})

  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key

      // キーリピート防止（すでに押されている場合は無視）
      if (pressedKeys.current.has(key)) {
        return
      }

      pressedKeys.current.add(key)

      // 移動系は連続入力対応
      const now = Date.now()
      const moveDelay = 150 // 移動の遅延時間（ms）

      if (key === keyBindings.moveLeft && (!lastMoveTime.current[key] || now - lastMoveTime.current[key] > moveDelay)) {
        callbacks.onMoveLeft()
        lastMoveTime.current[key] = now
      } else if (key === keyBindings.moveRight && (!lastMoveTime.current[key] || now - lastMoveTime.current[key] > moveDelay)) {
        callbacks.onMoveRight()
        lastMoveTime.current[key] = now
      } else if (key === keyBindings.moveForward && (!lastMoveTime.current[key] || now - lastMoveTime.current[key] > moveDelay)) {
        callbacks.onMoveForward()
        lastMoveTime.current[key] = now
      } else if (key === keyBindings.moveBackward && (!lastMoveTime.current[key] || now - lastMoveTime.current[key] > moveDelay)) {
        callbacks.onMoveBackward()
        lastMoveTime.current[key] = now
      }
      // 回転系は1回のみ
      else if (key === keyBindings.rotateX) {
        callbacks.onRotateX()
      } else if (key === keyBindings.rotateXReverse) {
        callbacks.onRotateXReverse()
      } else if (key === keyBindings.rotateY) {
        callbacks.onRotateY()
      } else if (key === keyBindings.rotateYReverse) {
        callbacks.onRotateYReverse()
      } else if (key === keyBindings.rotateZ) {
        callbacks.onRotateZ()
      } else if (key === keyBindings.rotateZReverse) {
        callbacks.onRotateZReverse()
      }
      // その他の操作
      else if (key === keyBindings.hardDrop) {
        callbacks.onHardDrop()
      } else if (key === keyBindings.hold) {
        callbacks.onHold()
      } else if (key === keyBindings.pause) {
        callbacks.onPause()
      } else if (key === keyBindings.restart) {
        callbacks.onRestart()
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      pressedKeys.current.delete(event.key)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [keyBindings, callbacks, enabled])
}
