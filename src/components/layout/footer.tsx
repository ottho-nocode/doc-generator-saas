import { FileText } from 'lucide-react'
export function Footer() {
  return <footer className="border-t border-gray-200 bg-white"><div className="mx-auto max-w-7xl px-4 py-8"><div className="flex flex-col md:flex-row items-center justify-between gap-4"><div className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary-600" /><span className="font-semibold text-gray-900">DocGen</span></div><p className="text-sm text-gray-500">© {new Date().getFullYear()} DocGen. Propulsé par IA.</p></div></div></footer>
}
