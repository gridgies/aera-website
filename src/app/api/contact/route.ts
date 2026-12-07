import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { clientIp, isHoneypotFilled, isValidEmail, optionalText, rateLimit, tooManyRequests } from "@/lib/requestGuard";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (isHoneypotFilled(body)) {
      return NextResponse.json({ message: "Deine Nachricht wurde erfolgreich gesendet. Wir melden uns bald!" }, { status: 201 });
    }
    if (!rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60_000)) return tooManyRequests();

    const { email } = body;
    const name = optionalText(body.name, 100);
    const subject = optionalText(body.subject, 200);
    const message = optionalText(body.message, 5000);
    if (name === undefined || subject === undefined || message === undefined) {
      return NextResponse.json({ error: "Eingabe zu lang. Bitte kürze deine Nachricht." }, { status: 400 });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Bitte fülle alle Pflichtfelder aus." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Bitte gib eine gültige E-Mail-Adresse an." },
        { status: 400 }
      );
    }

    const { error } = await getSupabaseAdmin().from("contact_submissions").insert({
      name,
      email: email.toLowerCase().trim(),
      subject,
      message,
      status: "new",
    });

    if (error) throw error;

    return NextResponse.json(
      { message: "Deine Nachricht wurde erfolgreich gesendet. Wir melden uns bald!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Ein Fehler ist aufgetreten. Bitte versuche es erneut." },
      { status: 500 }
    );
  }
}
