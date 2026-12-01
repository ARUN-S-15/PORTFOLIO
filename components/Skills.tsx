'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import {
  LuBrainCircuit,
  LuDatabase,
  LuCpu,
  LuEye,
  LuServer,
  LuCode,
  LuCloud,
  LuWrench,
  LuSparkles,
  LuSearch,
  LuTerminal,
  LuFileText,
  LuShield,
  LuBox,
} from 'react-icons/lu'
import {
  SiPython,
  SiC,
  SiTensorflow,
  SiPytorch,
  SiKeras,
  SiScikitlearn,
  SiNumpy,
  SiPandas,
  SiOpencv,
  SiFastapi,
  SiFlask,
  SiSqlalchemy,
  SiMongodb,
  SiSqlite,
  SiMysql,
  SiDocker,
  SiRender,
  SiJupyter,
  SiPostman,
  SiPytest,
  SiOpenai,
  SiLangchain,
} from 'react-icons/si'
import { FaAws, FaGitAlt, FaGithub } from 'react-icons/fa'
import { SKILL_CATEGORIES } from '@/data/portfolio'
import styles from './Skills.module.css'

const CATEGORY_ICONS: Record<string, ReactNode> = {
  genai: <LuBrainCircuit />,
  retrieval: <LuDatabase />,
  ml: <LuCpu />,
  cv: <LuEye />,
  backend: <LuServer />,
  languages: <LuCode />,
  infra: <LuCloud />,
  tools: <LuWrench />,
}

const SKILL_ICON_MAP: Record<string, ReactNode> = {
  Python: <SiPython />,
  C: <SiC />,
  SQL: <LuDatabase />,
  'Retrieval-Augmented Generation (RAG)': <LuSparkles />,
  'Large Language Models': <LuBrainCircuit />,
  LangChain: <SiLangchain />,
  LangGraph: <LuBrainCircuit />,
  'OpenAI API': <SiOpenai />,
  'Prompt Engineering': <LuTerminal />,
  'AI Agents': <LuCpu />,
  'Grounded Generation': <LuShield />,
  'Semantic Chunking': <LuFileText />,
  FAISS: <LuSearch />,
  'OpenAI Embeddings': <SiOpenai />,
  'Similarity Search': <LuSearch />,
  'Vector Search': <LuDatabase />,
  'Document Processing': <LuFileText />,
  TensorFlow: <SiTensorflow />,
  PyTorch: <SiPytorch />,
  Keras: <SiKeras />,
  'Scikit-learn': <SiScikitlearn />,
  NumPy: <SiNumpy />,
  Pandas: <SiPandas />,
  OpenCV: <SiOpencv />,
  YOLO: <LuEye />,
  YOLOv8: <LuEye />,
  FastAPI: <SiFastapi />,
  Flask: <SiFlask />,
  SQLAlchemy: <SiSqlalchemy />,
  MongoDB: <SiMongodb />,
  SQLite: <SiSqlite />,
  MySQL: <SiMysql />,
  Docker: <SiDocker />,
  AWS: <FaAws />,
  Render: <SiRender />,
  Git: <FaGitAlt />,
  GitHub: <FaGithub />,
  'VS Code': <LuCode />,
  'Jupyter Notebook': <SiJupyter />,
  Postman: <SiPostman />,
  pytest: <SiPytest />,
}

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">02 / Technical Stack</span>
          <h2 className="section-title">AI Engineering &amp; Systems Capabilities</h2>
          <p className="section-subtitle">
            Structured across Generative AI pipelines, retrieval systems, deep learning, computer vision, and backend deployment.
          </p>
        </motion.div>

        <div className={styles.bentoGrid}>
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.id}
              className={`${styles.categoryCard} ${category.priority ? styles.priorityCard : ''}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.titleRow}>
                  <span className={styles.categoryIcon}>
                    {CATEGORY_ICONS[category.id] ?? <LuBox />}
                  </span>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                </div>
                <span className={styles.categoryTag}>{category.tag}</span>
              </div>

              <div className={styles.skillPills}>
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`${styles.skillPill} ${category.priority ? styles.priorityPill : ''}`}
                  >
                    {SKILL_ICON_MAP[skill] && (
                      <span className={styles.skillIcon}>{SKILL_ICON_MAP[skill]}</span>
                    )}
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
