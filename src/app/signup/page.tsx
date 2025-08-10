'use client'
import { createClient } from '@supabase/supabase-js'
import { useState } from 'react'
import { Button, Container } from '@/src/components/ui'
export default function SignUp(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState('')
  async function submit(){
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
    const { error } = await supabase.auth.signUp({ email, password, options:{ data:{ full_name:name } } })
    if(error){ alert(error.message); return }
    alert('Check your email to confirm, then sign in.')
    window.location.href='/signin'
  }
  return (<Container className="py-12 max-w-md">
    <h1 className="text-2xl font-semibold">Create account</h1>
    <input className="w-full border rounded-2xl p-3 mt-4" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
    <input className="w-full border rounded-2xl p-3 mt-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
    <input className="w-full border rounded-2xl p-3 mt-3" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
    <div className="mt-4 flex justify-end"><Button onClick={submit}>Sign up</Button></div>
    <p className="text-sm mt-4">Already have an account? <a href="/signin">Sign in</a></p>
  </Container>)
}
