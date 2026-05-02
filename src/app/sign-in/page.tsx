import { SignInForm } from './_components'
import styles from './styles.module.scss'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'


const SignInPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  console.log({ session })
  if (session) {
    redirect('/')
  }

  return (
    <main className={styles.sign_in_page}>
      <SignInForm />
    </main>
  )
}

export default SignInPage
