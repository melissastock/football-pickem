'use client'
import { useState } from 'react'

export default function AdminPage() {
  const [schedule, setSchedule] = useState('')

  const importSchedule = async () => {
    await fetch('/api/import-schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: schedule
    })
    alert('Schedule imported!')
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Admin Console</h1>
      <textarea
        value={schedule}
        onChange={e => setSchedule(e.target.value)}
        className="w-full h-64 border p-2"
      />
      <button onClick={importSchedule} className="bg-blue-500 text-white px-4 py-2 mt-2 rounded">
        Import Schedule
      </button>
    </div>
  )
}