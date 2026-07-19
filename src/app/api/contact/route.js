import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    await resend.emails.send({
      // Resend's shared test domain — works immediately with no setup.
      // Once you verify your own domain in the Resend dashboard, change
      // this to something like "Portfolio <contact@yourdomain.com>".
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New message from ${name}`,
      text: `From: ${name} (${email})\n\n${message}`,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return Response.json(
      { error: "Something went wrong sending your message." },
      { status: 500 }
    );
  }
}
