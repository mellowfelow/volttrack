import PasscodeGate from '@/components/admin/PasscodeGate'
import './admin.css'

export const metadata = { title: 'Reply portal', robots: { index: false, follow: false } }

// `.vta` also tells admin.css to hide the shop's header, footer and chat bubble.
export default function AdminLayout({ children }) {
  return (
    <div className="vta">
      <PasscodeGate>{children}</PasscodeGate>
    </div>
  )
}
