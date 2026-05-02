import Image from "next/image"
import { authClient } from "@/lib/auth-client"
import Sidebar from "./_components/sidebar"
import styles from './home.module.scss'


export default async function Home() {
  // const user = await authClient.signIn.anonymous()
  // console.log({ user })
  return (
    <main className={styles.home_page}>
      <Sidebar />
    </main>
  )
}
