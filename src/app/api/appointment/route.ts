import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: NextRequest) {
  try {
    // Validate API key is present
    const apiKey = process.env.RESEND_API_KEY
    console.log('Environment check:', {
      hasApiKey: !!apiKey,
      apiKeyLength: apiKey?.length || 0,
      allEnvKeys: Object.keys(process.env).filter(k => k.includes('RESEND') || k.includes('CLINIC') || k.includes('FROM'))
    })
    
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set in environment variables')
      console.error('Available env vars:', Object.keys(process.env).filter(k => k.startsWith('RESEND') || k.startsWith('CLINIC') || k.startsWith('FROM')))
      return NextResponse.json(
        { error: 'Email service is not configured. Please restart your dev server after creating .env.local' },
        { status: 500 }
      )
    }

    const resend = new Resend(apiKey)

    const body = await request.json()
    const { name, phone, email, message } = body

    // Validate required fields
    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: 'Name, phone, and email are required' },
        { status: 400 }
      )
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'delivered@resend.dev',
      to: process.env.CLINIC_EMAIL || 'the_kut@yahoo.com',
      subject: 'New Appointment Request',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
              .content { background-color: #f9fafb; padding: 20px; border-radius: 5px; margin-top: 20px; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #1e40af; }
              .value { color: #374151; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>New Appointment Request</h1>
              </div>
              <div class="content">
                <div class="field">
                  <p class="label">Name:</p>
                  <p class="value">${name}</p>
                </div>
                <div class="field">
                  <p class="label">Phone:</p>
                  <p class="value">${phone}</p>
                </div>
                <div class="field">
                  <p class="label">Email:</p>
                  <p class="value">${email}</p>
                </div>
                <div class="field">
                  <p class="label">Message:</p>
                  <p class="value">${message || 'No message provided'}</p>
                </div>
                <div class="field">
                  <p class="label">Submitted:</p>
                  <p class="value">${new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: 'Appointment request sent successfully', data },
      { status: 200 }
    )
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

