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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email.trim())) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim()

    if (!resendApiKey) {
      return NextResponse.json(
        {
          configured: false,
          code: 'EMAIL_SERVICE_UNCONFIGURED',
          error:
            'Automated contact delivery is not configured in this environment. You can send your message directly via email.',
        },
        { status: 503 }
      )
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: 'arunsubramaniyan323@gmail.com',
        reply_to: body.email.trim(),
        subject: `New Portfolio Contact from ${body.name.trim()}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(body.name.trim())}</p>
          <p><strong>Email:</strong> ${escapeHtml(body.email.trim())}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(body.message.trim()).replace(/\n/g, '<br>')}</p>
        `,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Resend API error:', errorText)
      return NextResponse.json(
        { error: 'Failed to send email. Please try reaching out directly via email.' },
        { status: 502 }
      )
    }

    const data = await response.json()
    return NextResponse.json({ success: true, id: data.id }, { status: 200 })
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
