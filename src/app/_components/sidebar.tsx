'use client'

import styles from './styles.module.scss'
import { SidebarIcon } from "lucide-react"

const Sidebar = () => {
  return (
    <nav className={styles.sidebar}>
      <SidebarIcon />
    </nav>
  )

}

export default Sidebar
