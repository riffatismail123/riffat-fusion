import { NextResponse } from "next/server";
import { transporter } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    // 1. Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // 2. Transporter connection check (Optional but recommended for debugging)
    try {
      await transporter.verify();
    } catch (verifyError) {
      console.error("Nodemailer Verify Error:", verifyError);
      return NextResponse.json({ error: "Email configuration issue" }, { status: 500 });
    }

    // 3. Send email via NodeMailer
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER, // Aapki apni email par message ayega
      subject: `New message from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #db2777;">New Contact Message</h2>
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <hr style="border: 0; border-top: 1px solid #eee;" />
          <p><b>Message:</b></p>
          <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">${message}</p>
        </div>
      `,
    });

    // 4. Save message to database (Neon DB)
    // Make sure your schema has a 'Contact' model
    await prisma.contact.create({
      data: { name, email, message },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Contact API Full Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send message" },
      { status: 500 }
    );
  }
}