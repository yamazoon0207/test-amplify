'use client'

import { useEffect, useState } from 'react'
import { backend } from '@/lib/backend'

type Note = { id: number; body: string }

export default function Home() {
  const [email, setEmail] = useState<string | null>(null)
  const [notes, setNotes] = useState<Note[]>([])
  const [message, setMessage] = useState('')

  async function loadNotes() {
    const { data } = await backend().from('notes').select('id, body').order('id')
    setNotes(data ?? [])
  }

  useEffect(() => {
    backend().auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null)
      if (data.session) loadNotes()
    })
  }, [])

  async function signUp(form: FormData) {
    const { error } = await backend().auth.signUp.email({
      email: String(form.get('email')),
      password: String(form.get('password')),
    })
    if (error) return setMessage(error.code ?? 'Sign-up failed')
    location.reload()
  }

  async function signIn(form: FormData) {
    const { error } = await backend().auth.signIn.email({
      email: String(form.get('email')),
      password: String(form.get('password')),
    })
    if (error) return setMessage(error.code ?? 'Sign-in failed')
    location.reload()
  }

  async function addNote(form: FormData) {
    await backend().from('notes').insert({ body: String(form.get('body')) })
    loadNotes()
  }

  async function signOut() {
    await backend().auth.signOut()
    location.reload()
  }

  if (!email) {
    return (
      <form action={signUp}>
        <h1>Notes</h1>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required minLength={8} />
        <button>Sign up</button>
        <button formAction={signIn}>Sign in</button>
        <p>{message}</p>
      </form>
    )
  }

  return (
    <main>
      <h1>Notes for {email}</h1>
      <form action={addNote}>
        <input name="body" placeholder="New note" required />
        <button>Add</button>
      </form>
      <ul>{notes.map((note) => <li key={note.id}>{note.body}</li>)}</ul>
      <button onClick={signOut}>Sign out</button>
    </main>
  )
}
