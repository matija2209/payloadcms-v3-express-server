import { buildConfig } from "payload"
import { postgresAdapter } from "@payloadcms/db-postgres";


const payloadConfig =  buildConfig({
  secret:"RICAHARD",
  db: postgresAdapter({
    pool: {
      connectionString: "postgresql://u_madvwn3e:OZsG--Hl.AZPtb30RbCp@localhost:5433/payload_test_db?schema=public",
    },
    push: false, // Disable push mode - use migrations instead
    migrationDir: "./src/migrations", // Explicit migration directory
  }),
  collections: [
    {
      slug: 'users',
      auth: true,
      fields: [],
    },
  ],
})


export default payloadConfig