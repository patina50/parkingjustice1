'use client'
import { createClient } from '@supabase/supabase-js'
import { useState } from 'react'
import { Button, Container } from '@/src/components/ui'
export default function SignIn(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  async function submit(){
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if(error){ alert(error.message); return }
    window.location.href='/app/dashboard'
  }
  return (<Container className="py-12 max-w-md">
    <h1 className="text-2xl font-semibold">Sign in</h1>
    <input className="w-full border rounded-2xl p-3 mt-4" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
    <input className="w-full border rounded-2xl p-3 mt-3" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
    <div className="mt-4 flex justify-end"><Button onClick={submit}>Continue</Button></div>
    <p className="text-sm mt-4">No account? <a href="/signup">Create one</a></p>
  </Container>)
}
