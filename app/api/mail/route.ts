import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import {
  issueFormToken,
  checkFormToken,
  checkOrigin,
  looksLikeSpam,
} from "@/app/utils/form-guard";

export const dynamic = "force-dynamic";

// The form asks for a signed token when it is shown; bots that post straight to the API don't have one.
export async function GET() {
  return NextResponse.json(
    { token: issueFormToken() },
    { headers: { "cache-control": "private, no-store" } }
  );
}

export async function POST(request: NextRequest) {
  if (!checkOrigin(request.headers.get("origin"))) {
    return NextResponse.json({ error: "Rejected" }, { status: 403 });
  }
  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }
  const { email, name, message, honeypot, token } = body || {};

  if (honeypot) {
    return NextResponse.json({ error: "Rejected" }, { status: 400 });
  }
  if (
    typeof name !== "string" || !name.trim() || name.length > 200 ||
    typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== "string" || !message.trim() || message.length > 5000
  ) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  // Signed by this server when the form was shown, at least 3 s ago — can't be faked by the client.
  if (!checkFormToken(token)) {
    return NextResponse.json({ error: "Expired form, reload the page" }, { status: 400 });
  }
  // Links are the main payload of contact-form spam.
  if ((message.match(/https?:\/\//g) || []).length > 3) {
    return NextResponse.json({ error: "Too many links" }, { status: 400 });
  }
  // Gibberish bot submissions: pretend success so the bot has nothing to adjust to, send nothing.
  if (looksLikeSpam(name, email, message)) {
    console.warn("contact form: spam dropped", { email });
    return NextResponse.json({ message: "Email sent" });
  }

  const transport = nodemailer.createTransport({
    service: "gmail",
    /* 
      setting service as 'gmail' is same as providing these setings:
      host: "smtp.gmail.com",
      port: 465,
      secure: true
      If you want to use a different email provider other than gmail, you need to provide these manually.
      Or you can go use these well known services and their settings at
      https://github.com/nodemailer/nodemailer/blob/master/lib/well-known/services.json
  */
    auth: {
      user: process.env.MY_EMAIL,
      pass: process.env.MY_PASSWORD,
    },
  });

  const mailOptions: Mail.Options = {
    from: process.env.MY_EMAIL,
    to: process.env.MY_EMAIL,
    // cc: email, (uncomment this line if you want to send a copy to the sender)
    replyTo: email,
    subject: `Message from ${name.slice(0, 100)} (${email})`,
    text: message,
  };

  const sendMailPromise = () =>
    new Promise<string>((resolve, reject) => {
      transport.sendMail(mailOptions, function (err) {
        if (!err) {
          resolve("Email sent");
        } else {
          reject(err.message);
        }
      });
    });

  try {
    await sendMailPromise();
    return NextResponse.json({ message: "Email sent" });
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}
