import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import {
  issueFormToken,
  checkFormToken,
  checkOrigin,
  looksLikeSpam,
} from "@/app/utils/form-guard";
import { sendLead } from "@/app/utils/desk";
import { goodContact, isEmail } from "@/app/utils/contact";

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
  const { name, message, honeypot, token } = body || {};
  // a phone, an email or a Telegram handle; pages opened before this change still send `email`
  const rawContact = body?.contact ?? body?.email;
  const contact = typeof rawContact === "string" ? rawContact.replace(/[\r\n]+/g, " ").trim() : "";

  if (honeypot) {
    return NextResponse.json({ error: "Rejected" }, { status: 400 });
  }
  if (
    typeof name !== "string" || !name.trim() || name.length > 200 ||
    contact.length > 200 || !goodContact(contact) ||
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
  if (looksLikeSpam(name, contact, message)) {
    console.warn("contact form: spam dropped");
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
    ...(isEmail(contact) ? { replyTo: contact } : {}),
    subject: `Message from ${name.replace(/[\r\n]+/g, " ").slice(0, 100)} (${contact})`,
    text: `${message}\n\n${name}\n${contact}`,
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

  // The same message also becomes a lead in the helpdesk. One of the two is enough for the visitor.
  const [mail, lead] = await Promise.all([
    sendMailPromise().then(() => true, (err) => (console.error("contact form: email failed", err), false)),
    sendLead(request, { message: message.trim(), contact, name: name.trim().slice(0, 100), kind: "form" }),
  ]);
  if (mail || lead === "ok") return NextResponse.json({ message: "Email sent" });
  return NextResponse.json({ error: "Could not send" }, { status: 500 });
}
