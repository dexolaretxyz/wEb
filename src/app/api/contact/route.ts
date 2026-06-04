import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, enquiryType, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email and message are required.' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      )
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    // Email to Dexolaret (notification)
    const notificationEmail = {
      from: `"Dexolaret Website" <${process.env.GMAIL_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: email,
      subject: `New Enquiry: ${enquiryType || 'General'} — from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
              .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
              .header { background: #032b0a; padding: 32px; text-align: center; }
              .header h1 { color: #39FF14; font-size: 24px; margin: 0; letter-spacing: -0.5px; }
              .header p { color: #86efac; font-size: 14px; margin: 8px 0 0; }
              .body { padding: 32px; }
              .field { margin-bottom: 20px; }
              .field label { display: block; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #6b7280; margin-bottom: 4px; }
              .field p { font-size: 16px; color: #111827; margin: 0; padding: 12px; background: #f9fafb; border-radius: 6px; border: 1px solid #e5e7eb; }
              .message-box { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; font-size: 15px; color: #111827; line-height: 1.6; white-space: pre-wrap; }
              .footer { background: #f9fafb; padding: 20px 32px; border-top: 1px solid #e5e7eb; text-align: center; }
              .footer p { font-size: 12px; color: #9ca3af; margin: 0; }
              .badge { display: inline-block; background: #032b0a; color: #39FF14; font-size: 12px; font-weight: bold; padding: 4px 12px; border-radius: 20px; margin-bottom: 16px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>dexolaret</h1>
                <p>New website enquiry received</p>
              </div>
              <div class="body">
                <div class="badge">${enquiryType || 'General Enquiry'}</div>

                <div class="field">
                  <label>Full Name</label>
                  <p>${name}</p>
                </div>

                <div class="field">
                  <label>Email Address</label>
                  <p>${email}</p>
                </div>

                ${company ? `
                <div class="field">
                  <label>Company / Organisation</label>
                  <p>${company}</p>
                </div>
                ` : ''}

                <div class="field">
                  <label>Message</label>
                  <div class="message-box">${message}</div>
                </div>
              </div>
              <div class="footer">
                <p>This enquiry was submitted via the Dexolaret website contact form.</p>
                <p style="margin-top:8px;">Reply directly to this email to respond to ${name}.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    }

    // Auto-reply to sender
    const autoReplyEmail = {
      from: `"Dexolaret" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `We received your message — Dexolaret`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0; }
              .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
              .header { background: #032b0a; padding: 32px; text-align: center; }
              .header h1 { color: #39FF14; font-size: 24px; margin: 0; }
              .header p { color: #86efac; font-size: 14px; margin: 8px 0 0; }
              .body { padding: 32px; }
              .body p { font-size: 15px; color: #374151; line-height: 1.7; }
              .highlight { background: #f0fdf4; border-left: 3px solid #39FF14; padding: 16px 20px; border-radius: 0 6px 6px 0; margin: 24px 0; }
              .highlight p { margin: 0; color: #166534; font-size: 14px; }
              .footer { background: #f9fafb; padding: 20px 32px; border-top: 1px solid #e5e7eb; text-align: center; }
              .footer p { font-size: 12px; color: #9ca3af; margin: 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>dexolaret</h1>
                <p>Powering Africa's Digital Infrastructure</p>
              </div>
              <div class="body">
                <p>Hi ${name},</p>
                <p>Thank you for reaching out to Dexolaret. We have received your message and our team will be in touch with you shortly.</p>

                <div class="highlight">
                  <p>⏱ We aim to respond within <strong>2 business days</strong>.</p>
                </div>

                <p>In the meantime, you can learn more about our infrastructure and services at <a href="https://dexolaret.com" style="color:#032b0a;">dexolaret.com</a>.</p>

                <p>Best regards,<br/><strong>The Dexolaret Team</strong></p>
              </div>
              <div class="footer">
                <p>Dexolaret · Nigeria · dexolaretxyz@gmail.com</p>
                <p style="margin-top:6px;">Built in Africa. For Africa.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    }

    // Send both emails
    await transporter.sendMail(notificationEmail)
    await transporter.sendMail(autoReplyEmail)

    return NextResponse.json(
      { success: true, message: 'Message sent successfully.' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
