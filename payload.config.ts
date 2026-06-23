import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'

import { Inquiries } from './src/collections/Inquiries'
import { Media } from './src/collections/Media'
import { Services } from './src/collections/Services'
import { Showcases } from './src/collections/Showcases'
import { Testimonials } from './src/collections/Testimonials'
import { Users } from './src/collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' - 9Solution CMS',
    },
  },
  collections: [Users, Media, Services, Showcases, Testimonials, Inquiries],
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || 'file:./payload.db',
    },
  }),
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || '9solution-local-development-secret-change-before-production',
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
})
