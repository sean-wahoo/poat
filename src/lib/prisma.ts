import { PrismaClient } from '@/../prisma/generated/prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { getDicebearImage } from './utils'

declare global {
  var prisma: PrismaClient | undefined
}
const connectionString = `${process.env.DATABASE_URL}`
export const prisma = globalThis.prisma || new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: connectionString })
}).$extends({
  name: 'set_custom_profile_image',
  query: {
    user: {
      async create({ model, operation, args, query }) {
        return query({
          ...args,
          data: {
            ...args.data,
            image: getDicebearImage(args.data.name)
          }
        })
      }
    }
  }

})

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma

export default prisma
