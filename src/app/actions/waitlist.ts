"use server"

import { Resend } from "resend"
import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import path from "path"

const resend = new Resend(process.env.RESEND_API_KEY)

interface WaitlistData {
  email: string
  company?: string
  timestamp: string
  source: string
}

interface WaitlistResponse {
  success: boolean
  error?: string
}

export async function submitWaitlist(data: WaitlistData): Promise<WaitlistResponse> {
  try {
    // DEBUG: Check environment variables
    console.log("🔍 DEBUG: Environment check")
    console.log("RESEND_API_KEY exists:", !!process.env.RESEND_API_KEY)
    console.log("RESEND_API_KEY length:", process.env.RESEND_API_KEY?.length || 0)
    console.log("RESEND_API_KEY starts with:", process.env.RESEND_API_KEY?.substring(0, 10) || "undefined")

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return { success: false, error: "Invalid email format" }
    }

    // Save to local file (always works)
    await saveToLocalFile(data)

    // Submit to Google Form (if configured)
    await submitToGoogleForm(data)

    // Send notification email to team
    await sendNotificationEmail(data)

    // Send confirmation email to user
    await sendConfirmationEmail(data)

    return { success: true }
  } catch (error) {
    console.error("❌ Waitlist submission error:", error)
    return { success: false, error: "Failed to join waitlist. Please try again." }
  }
}

async function saveToLocalFile(data: WaitlistData) {
  try {
    const dataDir = path.join(process.cwd(), "data")
    const filePath = path.join(dataDir, "waitlist.json")

    // Create data directory if it doesn't exist
    if (!existsSync(dataDir)) {
      await mkdir(dataDir, { recursive: true })
    }

    // Read existing data or create empty array
    let existingData = []
    if (existsSync(filePath)) {
      const fileContent = await readFile(filePath, "utf-8")
      existingData = JSON.parse(fileContent)
    }

    // Add new signup with additional metadata
    const newEntry = {
      ...data,
      id: Date.now().toString(),
      userAgent: process.env.USER_AGENT || "unknown",
      ipAddress: "hidden-for-privacy",
      signupDate: new Date().toISOString(),
      emailSent: false, // Will be updated after email is sent
    }

    existingData.push(newEntry)

    // Save updated data
    await writeFile(filePath, JSON.stringify(existingData, null, 2))

    console.log(`✅ Saved signup to local file: ${data.email}`)
    console.log(`📊 Total signups: ${existingData.length}`)
  } catch (error) {
    console.error("❌ Failed to save to local file:", error)
    // Don't throw - continue with other operations
  }
}

async function submitToGoogleForm(data: WaitlistData) {
  try {
    // Skip Google Form if URL is not provided
    if (!process.env.GOOGLE_FORM_URL) {
      console.log("⏭️ Google Form URL not provided, skipping...")
      return
    }

    console.log("📝 Attempting to submit to Google Form...")

    // Submit to Google Form using form data
    const formData = new FormData()
    formData.append("entry.EMAIL_FIELD_ID", data.email)
    formData.append("entry.COMPANY_FIELD_ID", data.company || "")
    formData.append("entry.TIMESTAMP_FIELD_ID", data.timestamp)
    formData.append("entry.SOURCE_FIELD_ID", data.source)

    await fetch(process.env.GOOGLE_FORM_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    })

    console.log("✅ Successfully submitted to Google Form")
  } catch (error) {
    console.error("❌ Failed to submit to Google Form:", error)
  }
}

async function sendNotificationEmail(data: WaitlistData) {
  try {
    console.log("📧 Attempting to send notification email...")

    if (!process.env.RESEND_API_KEY) {
      console.log("❌ RESEND_API_KEY not found in environment variables")
      console.log(
        "Available env vars:",
        Object.keys(process.env).filter((key) => key.includes("RESEND")),
      )
      return
    }

    console.log("✅ RESEND_API_KEY found, initializing Resend...")

    // Get current signup count
    const signupCount = await getSignupCount()

    console.log("📤 Sending notification email via Resend...")

    const result = await resend.emails.send({
      from: "CortexWork Waitlist <noreply@cortexwork.ai>",
      to: ["info@cortexwork.ai"],
      subject: `🚀 New Waitlist Signup #${signupCount} - CortexWork`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; color: white; text-align: center; margin-bottom: 30px;">
            <h1 style="margin: 0; font-size: 24px;">New Waitlist Signup #${signupCount}! 🎉</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">Total signups: ${signupCount}</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #333; margin-top: 0;">Contact Details</h2>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${data.email}</p>
            <p style="margin: 10px 0;"><strong>Company:</strong> ${data.company || "Not provided"}</p>
            <p style="margin: 10px 0;"><strong>Source:</strong> ${data.source}</p>
            <p style="margin: 10px 0;"><strong>Timestamp:</strong> ${new Date(data.timestamp).toLocaleString()}</p>
          </div>

          <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #1976d2; margin-top: 0;">Quick Actions</h3>
            <p style="margin: 5px 0;"><strong>📧 Reply directly</strong> to this email to contact ${data.email}</p>
            <p style="margin: 5px 0;"><strong>📊 View all signups</strong> in your data/waitlist.json file</p>
            <p style="margin: 5px 0;"><strong>🔍 Search company</strong>: ${data.company || "No company provided"}</p>
          </div>
          
          <div style="text-align: center; padding: 20px;">
            <p style="color: #666; font-size: 14px;">
              This notification was sent automatically from the CortexWork waitlist system.
            </p>
          </div>
        </div>
      `,
    })

    console.log("✅ Notification email sent successfully!")
    console.log("📧 Email ID:", result.data?.id || "Email sent successfully")
  } catch (error) {
    console.error("❌ Failed to send notification email:")
    console.error("Error details:", error)
    // Don't throw - we still want to send confirmation email
  }
}

async function sendConfirmationEmail(data: WaitlistData) {
  try {
    console.log("📧 Attempting to send confirmation email...")

    if (!process.env.RESEND_API_KEY) {
      console.log("❌ RESEND_API_KEY not found for confirmation email")
      return
    }

    console.log("📤 Sending confirmation email via Resend...")

    const result = await resend.emails.send({
      from: "CortexWork Team <hello@cortexwork.ai>",
      to: [data.email],
      subject: "Welcome to the CortexWork Waitlist! 🚀",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; border-radius: 10px; color: white; text-align: center; margin-bottom: 30px;">
            <h1 style="margin: 0 0 10px 0; font-size: 28px;">Welcome to CortexWork! 🎉</h1>
            <p style="margin: 0; font-size: 16px; opacity: 0.9;">You're now on the waitlist for the future of project management</p>
          </div>
          
          <!-- Main Content -->
          <div style="padding: 0 20px;">
            <h2 style="color: #333; font-size: 22px; margin-bottom: 20px;">What happens next?</h2>
            
            <div style="background: #f8f9fa; padding: 25px; border-radius: 8px; margin-bottom: 25px;">
              <div style="display: flex; align-items: flex-start; margin-bottom: 20px;">
                <div style="background: #667eea; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 15px; flex-shrink: 0;">1</div>
                <div>
                  <h3 style="margin: 0 0 8px 0; color: #333;">Free Scout Scan</h3>
                  <p style="margin: 0; color: #666; line-height: 1.5;">We'll analyze your current project management setup and identify hidden inefficiencies - completely free.</p>
                </div>
              </div>
              
              <div style="display: flex; align-items: flex-start; margin-bottom: 20px;">
                <div style="background: #667eea; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 15px; flex-shrink: 0;">2</div>
                <div>
                  <h3 style="margin: 0 0 8px 0; color: #333;">Early Access</h3>
                  <p style="margin: 0; color: #666; line-height: 1.5;">Get priority access to CortexWork before the public launch, with special founding member benefits.</p>
                </div>
              </div>
              
              <div style="display: flex; align-items: flex-start;">
                <div style="background: #667eea; color: white; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 15px; flex-shrink: 0;">3</div>
                <div>
                  <h3 style="margin: 0 0 8px 0; color: #333;">Shape the Product</h3>
                  <p style="margin: 0; color: #666; line-height: 1.5;">Your feedback will directly influence CortexWork's development. Help us build the perfect AI PM for your team.</p>
                </div>
              </div>
            </div>
            
            <!-- CTA -->
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://cortexwork.ai/blog" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
                Read Our Story
              </a>
            </div>
            
            <!-- Stats -->
            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 25px; border-radius: 8px; color: white; text-align: center; margin: 30px 0;">
              <h3 style="margin: 0 0 15px 0;">Why Teams Choose CortexWork</h3>
              <div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
                <div style="margin: 10px;">
                  <div style="font-size: 24px; font-weight: bold;">70%</div>
                  <div style="font-size: 14px; opacity: 0.9;">Less Manual Work</div>
                </div>
                <div style="margin: 10px;">
                  <div style="font-size: 24px; font-weight: bold;">&lt;60</div>
                  <div style="font-size: 14px; opacity: 0.9;">Days ROI</div>
                </div>
                <div style="margin: 10px;">
                  <div style="font-size: 24px; font-weight: bold;">14+</div>
                  <div style="font-size: 14px; opacity: 0.9;">Days Early Warning</div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="text-align: center; padding: 30px 20px; border-top: 1px solid #eee; margin-top: 40px;">
            <p style="color: #666; font-size: 14px; margin: 0 0 10px 0;">
              Questions? Reply to this email - we read every message.
            </p>
            <p style="color: #999; font-size: 12px; margin: 0;">
              CortexWork - The AI Agent built to end status meetings forever
            </p>
          </div>
        </div>
      `,
    })

    console.log("✅ Confirmation email sent successfully!")
    console.log("📧 Email ID:", result.data?.id || "Email sent successfully")

    // Update local file to mark email as sent
    await updateEmailStatus(data.email, true)
  } catch (error) {
    console.error("❌ Failed to send confirmation email:")
    console.error("Error details:", error)
    throw error
  }
}

async function getSignupCount(): Promise<number> {
  try {
    const filePath = path.join(process.cwd(), "data", "waitlist.json")
    if (!existsSync(filePath)) return 0

    const fileContent = await readFile(filePath, "utf-8")
    const data = JSON.parse(fileContent)
    return data.length
  } catch (error) {
    return 0
  }
}

async function updateEmailStatus(email: string, emailSent: boolean) {
  try {
    const filePath = path.join(process.cwd(), "data", "waitlist.json")
    if (!existsSync(filePath)) return

    const fileContent = await readFile(filePath, "utf-8")
    const data = JSON.parse(fileContent)

    const entry = data.find(
      (item: { email: string; emailSent?: boolean; emailSentAt?: string }) => item.email === email,
    )
    if (entry) {
      entry.emailSent = emailSent
      entry.emailSentAt = new Date().toISOString()
      await writeFile(filePath, JSON.stringify(data, null, 2))
    }
  } catch (error) {
    console.error("Failed to update email status:", error)
  }
}
