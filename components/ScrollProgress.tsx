'use client'

import { motion, useScroll, useSpring } from 'framer-motion'
import styles from './ScrollProgress.module.css'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return <motion.div className={styles.bar} style={{ scaleX }} aria-hidden="true" />
}
