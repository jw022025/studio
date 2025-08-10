
'use server';

import * as React from 'react';
import { Resend } from 'resend';
import { z } from 'zod';
import ContactFormEmail from '@/emails/contact-form-email';

const sendEmailFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

const resendApiKey = process.env.RESEND_API_KEY;
const toEmail = process.env.TO_EMAIL || 'jw@aigenixsolutions.com';

export async function sendEmail(formData: { name: string; email: string; message: string }): Promise<{ success: boolean; error?: string }> {
  if (!resendApiKey) {
    console.error('RESEND_API_KEY is not set.');
    return { success: false, error: "The server is not configured to send emails. Please contact support." };
  }

  const validatedData = sendEmailFormSchema.safeParse(formData);

  if (!validatedData.success) {
      return { success: false, error: "Invalid form data provided." };
  }
  
  const { name, email, message } = validatedData.data;
  const resend = new Resend(resendApiKey);

  try {
    const { error } = await resend.emails.send({
      from: 'Aigenix Contact Form <onboarding@resend.dev>',
      to: [toEmail],
      reply_to: email,
      subject: `New message from ${name} via aigenixsolutions.com`,
      react: ContactFormEmail({
        senderName: name,
        senderEmail: email,
        message: message,
      }) as React.ReactElement,
    });

    if (error) {
      console.error({ error });
      return { success: false, error: "Failed to send email. Please try again later." };
    }

    return { success: true };
  } catch (err) {
    console.error('Error sending email:', err);
    return { success: false, error: 'An unexpected error occurred while sending the email.' };
  }
}
