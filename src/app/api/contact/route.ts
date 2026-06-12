import { NextResponse } from 'next/server';

const sanitizeInput = (text: string) => {
  return text.replace(/<[^>]*>?/gm, '').trim();
};

const validateEmail = (emailStr: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    const cleanName = typeof name === 'string' ? sanitizeInput(name) : '';
    const cleanEmail = typeof email === 'string' ? sanitizeInput(email) : '';
    const cleanSubject = typeof subject === 'string' ? sanitizeInput(subject) : 'demo';
    const cleanMessage = typeof message === 'string' ? sanitizeInput(message) : '';

    // Field-level validations
    if (!cleanName) {
      return NextResponse.json({ error: 'Callsign / Full Name is required.' }, { status: 400 });
    }

    if (!cleanEmail || !validateEmail(cleanEmail)) {
      return NextResponse.json({ error: 'Please enter a valid operator email address.' }, { status: 400 });
    }

    const validSubjects = ['demo', 'upload', 'integration', 'general'];
    if (!validSubjects.includes(cleanSubject)) {
      return NextResponse.json({ error: 'Invalid inquiry subject parameter.' }, { status: 400 });
    }

    if (cleanMessage.length < 10) {
      return NextResponse.json({ error: 'Inquiry details must be at least 10 characters long.' }, { status: 400 });
    }

    // Logging the sanitized submission on the server side
    console.log(`[BACKEND CONTACT SUBMISSION] Callsign: ${cleanName}, Email: ${cleanEmail}, Subject: ${cleanSubject}, Msg length: ${cleanMessage.length}`);

    return NextResponse.json({
      success: true,
      message: 'Transmission successfully processed and logged on the server.'
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid payload request structure.' }, { status: 400 });
  }
}
