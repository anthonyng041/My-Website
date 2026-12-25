import React, { useState } from 'react'
import { profile } from '../data/profile'

// Web3Forms access keys are public by design: they only allow sending to the owner's inbox.
const ACCESS_KEY = '41a1e913-442a-457f-8533-e3100ac159da'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), access_key: ACCESS_KEY }),
      })
      const result = await res.json()
      if (!result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <footer className="contact" id="contact">
      <div className="contact__inner">
        <div>
          <h2>Contact</h2>
          <p className="contact__lead">
            Hiring for a full stack role or a data science internship? Send me a message, in English or French.
          </p>
          <address>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
            <span>{profile.location}</span>
          </address>
          <p className="contact__links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.resume} download>Download resume</a>
          </p>
        </div>
        <form className="form" onSubmit={onSubmit}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" required />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required />
          <button className="button button--light" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending message' : 'Send message'}
          </button>
          <p className="form__status" role="status">
            {status === 'sent' && 'Message sent. I’ll reply to the email address you gave.'}
            {status === 'failed' && (
              <>Your message was not sent. Check your connection and try again, or email me at {profile.email}.</>
            )}
          </p>
        </form>
      </div>
      <p className="contact__copyright">© {new Date().getFullYear()} Anthony Nguyen</p>
    </footer>
  )
}
