import { FC, useCallback, useLayoutEffect, useRef, useState } from 'react'

import { Indicators } from '$app/ui'
import { IProductImage } from '$app/services'

import styles from './ProductPhotos.module.scss'

interface IProps {
  images: IProductImage[]
}

const innerModalWidth = () => Math.min(typeof window !== 'undefined' ? window.innerWidth : 375, 430) - 20

type TMouseDragState = { pointerId: number; startX: number; startScrollLeft: number }

export const ProductPhotos: FC<IProps> = ({ images }) => {
  const viewportRef = useRef<HTMLDivElement>(null)
  const mouseDragRef = useRef<TMouseDragState | null>(null)
  const settleAfterDragRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [offset, setOffset] = useState(0)
  const [slideWidth, setSlideWidth] = useState(0)
  const [isMouseDragging, setIsMouseDragging] = useState(false)
  const [isSettlingAfterDrag, setIsSettlingAfterDrag] = useState(false)

  const scrollHandler = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    setOffset(event.currentTarget.scrollLeft)
  }, [])

  const onViewportPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (images.length <= 1) return
      if (event.pointerType !== 'mouse' || event.button !== 0) return

      const el = viewportRef.current
      if (!el) return

      if (settleAfterDragRef.current) {
        clearTimeout(settleAfterDragRef.current)
        settleAfterDragRef.current = null
      }
      setIsSettlingAfterDrag(false)

      el.setPointerCapture(event.pointerId)
      mouseDragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startScrollLeft: el.scrollLeft,
      }
      setIsMouseDragging(true)
    },
    [images.length],
  )

  const onViewportPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const state = mouseDragRef.current
    if (!state || event.pointerId !== state.pointerId) return

    const el = viewportRef.current
    if (!el) return

    el.scrollLeft = state.startScrollLeft - (event.clientX - state.startX)
  }, [])

  const endMouseDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = mouseDragRef.current
      if (!state || event.pointerId !== state.pointerId) return

      mouseDragRef.current = null
      setIsMouseDragging(false)

      const el = viewportRef.current
      if (el?.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId)
      }

      if (!el || images.length <= 1) return

      const slideW = el.clientWidth
      if (slideW <= 0) return

      const maxIndex = images.length - 1
      const nearestIndex = Math.round(el.scrollLeft / slideW)
      const index = Math.max(0, Math.min(maxIndex, nearestIndex))
      const targetLeft = index * slideW

      if (Math.abs(targetLeft - el.scrollLeft) < 0.5) return

      if (settleAfterDragRef.current) {
        clearTimeout(settleAfterDragRef.current)
        settleAfterDragRef.current = null
      }

      setIsSettlingAfterDrag(true)
      el.scrollTo({ left: targetLeft, behavior: 'smooth' })

      settleAfterDragRef.current = setTimeout(() => {
        settleAfterDragRef.current = null
        setIsSettlingAfterDrag(false)
      }, 450)
    },
    [images.length],
  )

  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return

    const update = () => setSlideWidth(el.clientWidth)

    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      ro.disconnect()
    }
  }, [images.length])

  useLayoutEffect(() => {
    return () => {
      if (settleAfterDragRef.current) {
        clearTimeout(settleAfterDragRef.current)
      }
    }
  }, [])

  if (!images.length) {
    return <div className={styles.empty} />
  }

  return (
    <div className={styles.root}>
      <div
        ref={viewportRef}
        className={`${styles.viewport}${isMouseDragging ? ` ${styles.viewportDragging}` : ''}${
          isMouseDragging || isSettlingAfterDrag ? ` ${styles.viewportSnapOff}` : ''
        }`}
        onScroll={scrollHandler}
        onPointerDown={onViewportPointerDown}
        onPointerMove={onViewportPointerMove}
        onPointerUp={endMouseDrag}
        onPointerCancel={endMouseDrag}
        style={{
          overflowX: images.length > 1 ? 'auto' : 'hidden',
        }}
      >
        {images.map((item, index) => (
          <div key={`${item.url}-${index}`} className={styles.slide}>
            <img
              src={item.url}
              className={styles.image}
              alt=""
              draggable={false}
            />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <Indicators
          length={images.length}
          offset={offset}
          slideWidth={slideWidth > 0 ? slideWidth : innerModalWidth()}
        />
      )}
    </div>
  )
}
