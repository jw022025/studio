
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
const toEmail = process.env.RESEND_TO_EMAIL;
const fromEmail = process.env.RESEND_FROM_EMAIL;

export async function sendEmail(formData: { name: string; email: string; message: string }): Promise<{ success: boolean; error?: string }> {
  if (!resendApiKey || !toEmail || !fromEmail) {
    console.error('Email environment variables are not set.');
    return { success: false, error: "The server is not configured to send emails. Please contact support." };
  }

  const validatedData = sendEmailFormSchema.safeParse(formData);

  if (!validatedData.success) {
      // Transforming Zod's error structure into a user-friendly string.
      const errorMessages = validatedData.error.issues.map(issue => `${issue.path.join('.')} - ${issue.message}`).join(', ');
      return { success: false, error: `Invalid form data provided: ${errorMessages}` };
  }
  
  const { name, email, message } = validatedData.data;
  const resend = new Resend(resendApiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: `Aigenix Contact Form <${fromEmail}>`,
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
      // Provide a more specific error message if available
      return { success: false, error: `Failed to send email: ${error.message}. Please try again later.` };
    }

    return { success: true };
  } catch (err) {
    console.error('Error sending email:', err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
    return { success: false, error: `An unexpected error occurred: ${errorMessage}` };
  }
}
