'use client'
import Link from 'next/link'
import { Button, Container } from '@/src/components/ui'
export default function Page(){
  return (<main>
    <Container className="py-16">
      <h1 className="text-5xl font-extrabold text-indigo-700">ParkingJustice Pro</h1>
      <p className="mt-4 text-lg max-w-2xl">AI‑assisted appeals for UK PCN & PPC tickets. Sign up to start a guided 5‑step appeal.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/signin"><Button>Get started</Button></Link>
        <Link href="/privacy"><Button variant="outline">Privacy</Button></Link>
      </div>
    </Container>
    <section className="bg-indigo-50 border-y">
      <Container className="py-12 grid md:grid-cols-5 gap-6">
        {["1. Create","2. Upload","3. Predict","4. Pay","5. Download"].map((s,i)=>(
          <div key={i} className="rounded-2xl bg-white p-5 shadow-sm border">
            <div className="text-2xl font-bold">{s}</div>
            <p className="text-sm mt-2">Wizard with autosave & validation.</p>
          </div>
        ))}
      </Container>
    </section>
    <Container className="py-8 text-xs text-gray-600">Disclaimer: We are not a law firm.</Container>
  </main>);
}
