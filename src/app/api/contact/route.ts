import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    };
    return entities[character] || character;
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'تمامی فیلدها الزامی است' }, { status: 400 });
    }
    if (name.length > 120 || email.length > 254 || message.length < 5 || message.length > 10000) {
      return NextResponse.json({ error: 'طول اطلاعات واردشده معتبر نیست.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'نشانی ایمیل معتبر نیست.' }, { status: 400 });
    }

    let stored = false;
    if (isSupabaseConfigured()) {
      const { error } = await getSupabaseAdmin().from('contact_messages').insert({
        name,
        email,
        message,
        source: 'contact_form',
        status: 'new',
      });
      if (error) {
        console.error('Saving contact message to Supabase failed:', error.message);
      } else {
        stored = true;
      }
    }

    let emailSent = false;
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number.parseInt(process.env.SMTP_PORT || '587', 10),
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        });
        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeMessage = escapeHtml(message);
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: 'marsiehgou.mohammad@gmail.com',
          subject: `پیام جدید از فرم تماس سایت: ${name}`,
          text: `فرستنده: ${name}\nایمیل: ${email}\n\nپیام:\n${message}`,
          html: `<div dir="rtl" style="font-family:Tahoma,Arial;padding:20px;color:#333"><h2>پیام جدید از بخش تماس با ما</h2><p><strong>نام فرستنده:</strong> ${safeName}</p><p><strong>ایمیل:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p><hr/><p style="white-space:pre-wrap;line-height:1.8">${safeMessage}</p></div>`,
        });
        emailSent = true;
      } catch (emailError) {
        console.error('Error sending contact email:', emailError);
      }
    }

    if (!stored && !emailSent) {
      return NextResponse.json({ error: 'در حال حاضر امکان ثبت پیام وجود ندارد. لطفاً کمی بعد دوباره تلاش کنید.' }, { status: 503 });
    }

    return NextResponse.json({ success: true, stored, emailSent }, { status: 200 });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
