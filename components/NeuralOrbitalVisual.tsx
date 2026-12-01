'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import styles from './NeuralOrbitalVisual.module.css'

interface Node {
  x: number
  y: number
  baseX: number
  baseY: number
  z: number
  vx: number
  vy: number
  radius: number
  layer: number
  phase: number
}

interface Pulse {
  from: number
  to: number
  progress: number
  speed: number
  color: string
}

const FLOATING_CHIPS = [
  { label: 'RAG · FAISS', sub: 'Vector Retrieval', pos: 'topLeft' as const },
  { label: 'LLM · Agents', sub: 'LangGraph / GPT-4', pos: 'topRight' as const },
  { label: 'YOLOv8 · CV', sub: 'Real-Time Vision', pos: 'bottomLeft' as const },
  { label: 'FastAPI · Docker', sub: 'ML Inference API', pos: 'bottomRight' as const },
]

export default function NeuralOrbitalVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false })
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let width = 0
    let height = 0

    // Deterministic layered neural lattice + orbital ring nodes
    const nodes: Node[] = []
    const edges: Array<[number, number]> = []
    const pulses: Pulse[] = []

    const buildNetwork = (w: number, h: number) => {
      nodes.length = 0
      edges.length = 0
      pulses.length = 0

      const cx = w / 2
      const cy = h / 2
      const scale = Math.min(w, h) * 0.38

      // Center core node
      nodes.push({
        x: cx,
        y: cy,
        baseX: cx,
        baseY: cy,
        z: 1,
        vx: 0,
        vy: 0,
        radius: 6.5,
        layer: 0,
        phase: 0,
      })

      // Inner orbital ring (8 nodes)
      const innerCount = 8
      for (let i = 0; i < innerCount; i++) {
        const angle = (i / innerCount) * Math.PI * 2 - Math.PI / 2
        const r = scale * 0.46
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r
        nodes.push({
          x,
          y,
          baseX: x,
          baseY: y,
          z: 0.85,
          vx: 0,
          vy: 0,
          radius: 4,
          layer: 1,
          phase: i * 0.7,
        })
      }

      // Outer neural mesh ring (14 nodes)
      const outerCount = 14
      for (let i = 0; i < outerCount; i++) {
        const angle = (i / outerCount) * Math.PI * 2 + 0.22
        const r = scale * (0.86 + (i % 2 === 0 ? 0.1 : -0.06))
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r
        nodes.push({
          x,
          y,
          baseX: x,
          baseY: y,
          z: 0.65,
          vx: 0,
          vy: 0,
          radius: i % 3 === 0 ? 4.2 : 3,
          layer: 2,
          phase: i * 0.55,
        })
      }

      // Connect core to inner ring
      for (let i = 1; i <= innerCount; i++) {
        edges.push([0, i])
        const nextInner = i === innerCount ? 1 : i + 1
        edges.push([i, nextInner])
      }

      // Connect inner to outer
      for (let i = 1; i <= innerCount; i++) {
        const outerBase = 1 + innerCount
        const idx1 = outerBase + Math.floor(((i - 1) / innerCount) * outerCount)
        const idx2 = outerBase + ((Math.floor(((i - 1) / innerCount) * outerCount) + 1) % outerCount)
        const idx3 = outerBase + ((Math.floor(((i - 1) / innerCount) * outerCount) + outerCount - 1) % outerCount)
        edges.push([i, idx1])
        edges.push([i, idx2])
        edges.push([i, idx3])
      }

      // Connect outer neighbors
      const outerStart = 1 + innerCount
      for (let i = 0; i < outerCount; i++) {
        const a = outerStart + i
        const b = outerStart + ((i + 1) % outerCount)
        edges.push([a, b])
      }

      // Seed signal pulses
      const colors = ['#3b82f6', '#8b5cf6', '#06b6d4']
      for (let i = 0; i < 14; i++) {
        const edge = edges[i % edges.length]
        pulses.push({
          from: edge[0],
          to: edge[1],
          progress: (i / 14) % 1,
          speed: 0.0055 + (i % 4) * 0.0018,
          color: colors[i % colors.length],
        })
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildNetwork(width, height)
    }

    resize()
    window.addEventListener('resize', resize)

    let t = 0

    const draw = () => {
      if (document.hidden) {
        animationId = requestAnimationFrame(draw)
        return
      }

      t += prefersReducedMotion ? 0 : 0.015
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const maxR = Math.min(width, height) * 0.39

      // Draw subtle orbital guide rings
      ctx.save()
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 8])
      ctx.beginPath()
      ctx.arc(cx, cy, maxR * 0.46, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)'
      ctx.beginPath()
      ctx.arc(cx, cy, maxR * 0.88, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // Update node positions with organic harmonic motion & pointer parallax
      const px = (pointerRef.current.x - 0.5) * 18
      const py = (pointerRef.current.y - 0.5) * 18

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        const drift = node.layer === 0 ? 2 : node.layer === 1 ? 5 : 8
        const offsetX = Math.cos(t * 0.9 + node.phase) * drift
        const offsetY = Math.sin(t * 1.1 + node.phase) * drift
        const parallaxFactor = node.layer === 0 ? 0.35 : node.layer === 1 ? 0.7 : 1
        node.x = node.baseX + offsetX + (pointerRef.current.active ? px * parallaxFactor : 0)
        node.y = node.baseY + offsetY + (pointerRef.current.active ? py * parallaxFactor : 0)
      }

      // Draw connections
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i]
        const a = nodes[aIdx]
        const b = nodes[bIdx]
        if (!a || !b) continue

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.22)')
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.16)')

        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // Draw traveling neural signal pulses
      if (!prefersReducedMotion) {
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i]
          p.progress += p.speed
          if (p.progress >= 1) {
            p.progress = 0
            const nextEdge = edges[Math.floor(Math.random() * edges.length)]
            p.from = nextEdge[0]
            p.to = nextEdge[1]
          }

          const a = nodes[p.from]
          const b = nodes[p.to]
          if (!a || !b) continue

          const x = a.x + (b.x - a.x) * p.progress
          const y = a.y + (b.y - a.y) * p.progress

          ctx.beginPath()
          ctx.arc(x, y, 2.3, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.shadowColor = p.color
          ctx.shadowBlur = 10
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        const isCore = node.layer === 0

        if (isCore) {
          const halo = ctx.createRadialGradient(node.x, node.y, 2, node.x, node.y, 34)
          halo.addColorStop(0, 'rgba(6, 182, 212, 0.45)')
          halo.addColorStop(0.5, 'rgba(59, 130, 246, 0.18)')
          halo.addColorStop(1, 'rgba(59, 130, 246, 0)')
          ctx.beginPath()
          ctx.arc(node.x, node.y, 34, 0, Math.PI * 2)
          ctx.fillStyle = halo
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = isCore
          ? '#06b6d4'
          : node.layer === 1
          ? '#60a5fa'
          : '#a78bfa'
        ctx.fill()

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius + 3, 0, Math.PI * 2)
        ctx.strokeStyle = isCore
          ? 'rgba(6, 182, 212, 0.45)'
          : 'rgba(148, 163, 184, 0.18)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [prefersReducedMotion])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    }
  }

  const handlePointerLeave = () => {
    pointerRef.current.active = false
  }

  return (
    <div
      className={styles.stage}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive AI Neural Architecture Visualization"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.frame}>
        <div className={styles.frameHeader}>
          <div className={styles.dots}>
            <span />
            <span />
            <span />
          </div>
          <span className={styles.frameTitle}>neural_pipeline.graph</span>
          <span className={styles.statusBadge}>ACTIVE</span>
        </div>

        <div className={styles.canvasWrap}>
          <canvas ref={canvasRef} className={styles.canvas} />

          <div className={styles.coreLabel} aria-hidden="true">
            <span>AI CORE</span>
          </div>

          {FLOATING_CHIPS.map((chip, idx) => (
            <motion.div
              key={chip.label}
              className={`${styles.chip} ${styles[chip.pos]}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 + idx * 0.1 }}
            >
              <span className={styles.chipDot} />
              <div>
                <div className={styles.chipTitle}>{chip.label}</div>
                <div className={styles.chipSub}>{chip.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className={styles.frameFooter}>
          <span>RAG · LLMs · Computer Vision · FastAPI</span>
          <span>PyTorch / FAISS / YOLOv8</span>
        </div>
      </div>
    </div>
  )
}
