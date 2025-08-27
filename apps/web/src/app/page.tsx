import { api } from '@libs'
import { Doro } from '@shadcn/ui/components/doro/index'
import { connection } from 'next/server'

export default async function Home() {
  await connection()
  try {
    const { data } = await api.get()
    return (
      <div className="flex min-h-screen flex-col items-center justify-center space-y-5">
        <Doro />
        <h1 className="text-3xl">Shadcn UI + Next.js + Elysia + Turborepo</h1>
        <p className="text-xl">Data Acquisition: {data?.message}</p>
      </div>
    )
  } catch {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center space-y-5">
        <Doro />
        <h1 className="text-3xl">Shadcn UI + Next.js + Elysia + Turborepo</h1>
        <p className="text-xl">Data Acquisition: No Data</p>
      </div>
    )
  }
}
