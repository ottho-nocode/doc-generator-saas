'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FileText, Settings, LogOut, FolderOpen, CreditCard } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui'
import type { Profile } from '@/types'
export function Navbar({ profile }: { profile: Profile | null }) {
  const router = useRouter()
  const handleSignOut = async () => { await createClient().auth.signOut(); router.push('/login'); router.refresh() }
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex h-16 items-center justify-between">
        <Link href="/projects" className="flex items-center gap-2"><FileText className="h-8 w-8 text-primary-600" /><span className="text-xl font-bold text-gray-900">DocGen</span></Link>
        {profile ? <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full"><CreditCard className="h-4 w-4 text-gray-500" /><span className="text-sm font-medium text-gray-700">{profile.credits_remaining === -1 ? '∞' : profile.credits_remaining} crédits</span></div>
          <Link href="/projects" className="flex items-center gap-2 text-gray-600 hover:text-gray-900"><FolderOpen className="h-5 w-5" /></Link>
          <Link href="/settings" className="flex items-center gap-2 text-gray-600 hover:text-gray-900"><Settings className="h-5 w-5" /></Link>
          <Button variant="ghost" size="icon" onClick={handleSignOut}><LogOut className="h-5 w-5" /></Button>
        </div> : <div className="flex items-center gap-3"><Link href="/login"><Button variant="ghost">Connexion</Button></Link><Link href="/register"><Button>Inscription</Button></Link></div>}
      </div></div>
    </nav>
  )
}
