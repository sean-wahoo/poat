'use client'

import Button from '@/components/button'
import { AnimatePresence, motion, Transition } from 'motion/react'
import { signInEmail } from '@/lib/actions'
import { authClient } from '@/lib/auth-client'
import { ChevronLeftIcon, HatGlassesIcon, LoaderCircleIcon, MailIcon, StepBackIcon } from 'lucide-react'
import { useActionState, useState, useTransition } from 'react'
import styles from './styles.module.scss'
import Input from '@/components/input'

export const SignInForm = () => {
  // const [signInType, setSignInType] = useState<'anon' | 'email'>('anon')
  //
  const [formPage, setFormPage] = useState<number | null>(null);

  const initialData = { message: '', user: undefined, errors: [] }
  const [state, formAction, pending] = useActionState(signInEmail, initialData)
  const [isTransitionPending, startTransition] = useTransition()
  const transitionObj: Transition = {
    duration: .55,
    ease: [0.22, 0.61, 0.36, 1],
  }

  const onAnimationStart = (id: string) => {
    const thisDiv = document.getElementById(id);
    if (thisDiv) {
      thisDiv.style.top = "50%";
      thisDiv.style.transform = "translateY(-50%)"
    }
  }

  console.log({ state })
  return (
    <form className={styles.sign_in_form} action={formAction}>
      <AnimatePresence>
        {
          formPage === 1 || formPage === null ?
            <motion.div
              id="page_1_div"
              key="page_1"
              initial={{ opacity: formPage === null ? 1 : 0, translate: formPage === null ? "0" : "-36px" }}
              animate={{ opacity: 1, translate: "0", position: 'absolute' }}
              exit={{ opacity: 0, translate: formPage === 1 ? "0" : "-36px", position: 'absolute' }}
              onAnimationStart={() => onAnimationStart('page_1_div')}
              transition={transitionObj}
            >
              <Button onClick={() => { }}>
                <HatGlassesIcon />
                Sign In Anonymously
              </Button>
              <p>or</p>
              <Button
                classes={['inverted']}
                type="button"
                onClick={() => startTransition(() => setFormPage(2))}
              >
                <MailIcon />{'Email & Password'}
              </Button>
            </motion.div> :
            <motion.div
              key="page_2"
              id="page_2_div"
              initial={{ opacity: 0, translate: "36px", position: 'relative' }}
              animate={{ opacity: 1, translate: "0", position: 'absolute' }}
              exit={{ opacity: 0, translate: "36px" }}
              transition={transitionObj}
              onAnimationStart={() => onAnimationStart('page_2_div')}
            >
              <span className={styles.back} onClick={() => startTransition(() => setFormPage(1))}>
                <ChevronLeftIcon />
                <p>Go back</p>
              </span>
              <Input label="Email" name="email" type="email" />
              <Input label="Password" name="password" type="password" />
              <Button disabled={pending} classes={['inverted']}>{pending ? <LoaderCircleIcon className={styles.loader} /> : 'Submit'}</Button>
            </motion.div>
        }
      </AnimatePresence>
    </form>
  )
}
