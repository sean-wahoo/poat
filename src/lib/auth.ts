import { betterAuth, type BetterAuthOptions } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import prisma from "./prisma"
import { anonymous } from "better-auth/plugins"
import { faker } from '@faker-js/faker'
import { nextCookies } from "better-auth/next-js"

const authConfig: BetterAuthOptions = {
  database: prismaAdapter(prisma, { provider: 'sqlite' }),
  plugins: [
    anonymous({
      generateName: () => faker.person.firstName()
    }),
    nextCookies()
  ],
  emailAndPassword: {
    enabled: true
  }
}
export const auth = betterAuth(authConfig)
