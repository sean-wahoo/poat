'use server'
import { headers } from "next/headers"
import { auth } from "./auth"
import { z } from "zod"
import { faker } from '@faker-js/faker'
import { getDicebearImage } from "./utils"

const passwordSchema = z.string()
  .min(8, 'Must be at least 8 characters')
  .refine(p => /[A-Z]/.test(p), 'Must have 1 uppercase')
  .refine(p => /[a-z]/.test(p), 'Must have 1 lowercase')
  .refine(p => /[0-9]/.test(p), 'Must have 1 number')
  .refine(p => /[!@#$%^&*]/.test(p), 'Must use 1 special character')

const emailPasswordSchema = z.object({
  email: z.email({ pattern: z.regexes.html5Email }),
  password: passwordSchema,
  // type: z.literal(['email', 'anon']).default('anon')
})

export async function signUpEmail(_initialData: unknown, formData: FormData) {

  const fields = emailPasswordSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (!fields.success) {
    return {
      message: 'sign up failed', errors: z.treeifyError(fields.error).errors
    }
  }

  try {
    const name = faker.person.firstName()
    const signUpRes = await auth.api.signUpEmail({
      body: {
        name: name,
        email: fields.data.email,
        password: fields.data.password,
        image: getDicebearImage(name),
        callbackURL: `${process.env.BASE_URL}/`
      },
      headers: await headers()
    })
    return { message: 'sign up successful', user: signUpRes.user }
  } catch (e) {
    console.error('signInEmailPassword error', e)
    return { message: 'sign up failed', errors: [e] }
  }

}

export async function signInEmail(_initialData: unknown, formData: FormData) {

  const fields = emailPasswordSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (!fields.success) {
    return {
      message: 'sign in failed', errors: z.treeifyError(fields.error).errors
    }
  }

  try {
    const signInRes = await auth.api.signInEmail({
      body: {
        email: fields.data.email,
        password: fields.data.password
      },
      headers: await headers()
    })
    return { message: 'sign in successful', user: signInRes.user }
  } catch (e) {
    console.error('signInEmailPassword error', e)
    return { message: 'sign in failed', errors: [e] }
  }

}

// export async function signInEmailPassword(formData: FormData) {
//   'use server'
//   const fields = emailPasswordSchema.safeParse({
//     email: formData.get('email'),
//     password: formData.get('password')
//   })
//
//   if (!fields.success) {
//     return {
//       message: 'sign in failed', errors: z.treeifyError(fields.error).errors
//     }
//   }
//
//   try {
//     const signInRes = await auth.api.signInEmail({
//       body: {
//         email: fields.data.email,
//         password: fields.data.password
//       },
//       headers: await headers()
//     })
//     return { message: 'sign in successful', user: signInRes.user }
//   } catch (e) {
//     console.error('signInEmailPassword error', e)
//     return { message: 'sign in failed', errors: [e] }
//   }
// }
