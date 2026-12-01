import { NextRequest, NextResponse } from 'next/server'

interface EmailRequest {
  name: string
  email: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const body: EmailRequest = await request.json()

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: 'Please fill out your name, email, and message.' },
        { status: 400 }
      )
    }

    const name = body.name.trim()
    const email = body.email.trim()
    const message = body.message.trim()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim()
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim()

    if (resendApiKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: 'arunsubramaniyan323@gmail.com',
          reply_to: email,
          subject: `New Portfolio Contact from ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
          `,
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Resend API error:', errorText)
        return NextResponse.json(
          { error: 'Failed to send email via Resend. Please use Gmail or direct email below.' },
          { status: 502 }
        )
      }

      const data = await response.json()
      return NextResponse.json({ success: true, id: data.id }, { status: 200 })
    }

    if (web3FormsKey) {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `New Portfolio Contact from ${name}`,
          message,
          from_name: 'Arun S Portfolio',
        }),
      })

      const data = await response.json()
      if (!response.ok || !data?.success) {
        console.error('Web3Forms API error:', data)
        return NextResponse.json(
          { error: 'Failed to send email via Web3Forms. Please use Gmail or direct email below.' },
          { status: 502 }
        )
      }

      return NextResponse.json({ success: true }, { status: 200 })
    }

    return NextResponse.json(
      {
        configured: false,
        code: 'EMAIL_SERVICE_UNCONFIGURED',
        error:
          'Automated server email delivery is not configured yet (missing RESEND_API_KEY or WEB3FORMS_ACCESS_KEY). You can send your pre-filled message right now via Gmail or your email app.',
      },
      { status: 503 }
    )
  } catch (error) {
    console.error('Email send error:', error)
    return NextResponse.json(
      { error: 'Unexpected server error while sending message.' },
      { status: 500 }
    )
  }
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}
