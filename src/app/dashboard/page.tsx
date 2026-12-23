'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'

export default function DashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">
          ¡Bienvenido, {session?.user?.name}!
        </h1>
        <p className="text-slate-400 mt-2">
          Este es tu panel de control del CRM
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/dashboard/clients"
          className="bg-slate-800 rounded-xl p-6 hover:bg-slate-750 transition border border-slate-700"
        >
          <div className="text-blue-400 text-4xl mb-4">👥</div>
          <h2 className="text-xl font-semibold text-white mb-2">Clientes</h2>
          <p className="text-slate-400">
            Gestiona tu cartera de clientes y su información
          </p>
        </Link>

        <Link
          href="/dashboard/tasks"
          className="bg-slate-800 rounded-xl p-6 hover:bg-slate-750 transition border border-slate-700"
        >
          <div className="text-green-400 text-4xl mb-4">✓</div>
          <h2 className="text-xl font-semibold text-white mb-2">Tareas</h2>
          <p className="text-slate-400">
            Organiza y asigna tareas a tu equipo
          </p>
        </Link>

        <Link
          href="/dashboard/messages"
          className="bg-slate-800 rounded-xl p-6 hover:bg-slate-750 transition border border-slate-700"
        >
          <div className="text-purple-400 text-4xl mb-4">💬</div>
          <h2 className="text-xl font-semibold text-white mb-2">Chat Cifrado</h2>
          <p className="text-slate-400">
            Comunicación segura con tu equipo
          </p>
        </Link>
      </div>

      <div className="mt-12 bg-slate-800 rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Características</h3>
        <ul className="space-y-2 text-slate-300">
          <li>• Gestión de clientes con información completa</li>
          <li>• Tablero Kanban para tareas (pendiente, en revisión, completado)</li>
          <li>• Chat interno cifrado end-to-end</li>
          <li>• Panel de administración</li>
          <li>• Preparado para SMTP (envío de correos)</li>
        </ul>
      </div>
    </div>
  )
}
