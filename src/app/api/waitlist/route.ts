import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email } = body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    // Notification to Samuel
    await transporter.sendMail({
      from: `"Dexolaret Website" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email,
      subject: `New Shop Waitlist Signup — ${email}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
              .container { max-width: 560px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
              .header { background: #032b0a; padding: 28px 32px; text-align: center; }
              .header h1 { color: #39FF14; font-size: 22px; margin: 0; }
              .header p { color: #86efac; font-size: 13px; margin: 6px 0 0; }
              .body { padding: 32px; }
              .body p { font-size: 15px; color: #374151; line-height: 1.6; }
              .email-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px 20px; margin: 20px 0; }
              .email-box p { margin: 0; font-size: 18px; font-weight: bold; color: #032b0a; }
              .footer { background: #f9fafb; padding: 16px 32px; border-top: 1px solid #e5e7eb; text-align: center; }
              .footer p { font-size: 12px; color: #9ca3af; margin: 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>dexolaret</h1>
                <p>New shop waitlist signup</p>
              </div>
              <div class="body">
                <p>Someone just joined the Dexolaret shop waitlist:</p>
                <div class="email-box">
                  <p>${email}</p>
                </div>
                <p>They will be notified when the hardware marketplace launches.</p>
              </div>
              <div class="footer">
                <p>Dexolaret Shop Waitlist · dexolaretxyz@gmail.com</p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    // Auto-reply to person who signed up
    await transporter.sendMail({
      from: `"Dexolaret" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `You're on the list — Dexolaret Shop`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
              .container { max-width: 560px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
              .header { background: #032b0a; padding: 28px 32px; text-align: center; }
              .header h1 { color: #39FF14; font-size: 22px; margin: 0; }
              .header p { color: #86efac; font-size: 13px; margin: 6px 0 0; }
              .body { padding: 32px; }
              .body p { font-size: 15px; color: #374151; line-height: 1.6; }
              .highlight { background: #f0fdf4; border-left: 3px solid #39FF14; padding: 14px 18px; border-radius: 0 6px 6px 0; margin: 20px 0; }
              .highlight p { margin: 0; color: #166534; font-size: 14px; }
              .footer { background: #f9fafb; padding: 16px 32px; border-top: 1px solid #e5e7eb; text-align: center; }
              .footer p { font-size: 12px; color: #9ca3af; margin: 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>dexolaret</h1>
                <p>Hardware & Compute Marketplace</p>
              </div>
              <div class="body">
                <p>You're on the list! 🎉</p>
                <p>We're finalising partnerships to bring you enterprise servers, compute hardware, and GPU nodes built for Africa.</p>
                <div class="highlight">
                  <p>You'll be the <strong>first to know</strong> when we launch. We'll send you an exclusive early access notification.</p>
                </div>
                <p>In the meantime, explore what we're building at <a href="https://dexolaret.com" style="color:#032b0a;">dexolaret.com</a>.</p>
                <p>— The Dexolaret Team</p>
              </div>
              <div class="footer">
                <p>Dexolaret · Nigeria · dexolaretxyz@gmail.com</p>
                <p style="margin-top:6px;">Built in Africa. For Africa.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    return NextResponse.json(
      { success: true, message: "You're on the waitlist!" },
      { status: 200 }
    )

  } catch (error) {
    console.error('Waitlist error:', error)
    return NextResponse.json(
      { error: 'Failed to join waitlist. Please try again.' },
      { status: 500 }
    )
  }
}
