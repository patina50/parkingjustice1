'use client'
import { createClient } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { Container, Button } from '@/src/components/ui'
export default function Dashboard(){
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  const [user,setUser]=useState<any>(null)
  useEffect(()=>{ supabase.auth.getUser().then(({data})=> setUser(data.user)) },[])
  if(!user){ if(typeof window !== 'undefined') window.location.href='/signin'; return null }
  return (<Container className="py-10">
    <h1 className="text-3xl font-semibold">Welcome{user?.user_metadata?.full_name?`, ${user.user_metadata.full_name}`:''}</h1>
    <div className="mt-6 flex gap-3">
      <a href="/app/new"><Button>Start Appeal</Button></a>
      <a href="/app/account"><Button variant="outline">Account</Button></a>
    </div>
  </Container>)
}
