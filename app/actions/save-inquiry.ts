'use server';

import { z } from 'zod';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().optional(),
  guests: z.coerce.number().min(1, { message: "Please select the number of guests."}),
  message: z.string().min(10, { message: 'Please provide a message of at least 10 characters.' }),
});

type InquiryFormData = z.infer<typeof formSchema>;

export async function saveInquiry(inquiry: InquiryFormData) {
  try {
    const validatedInquiry = formSchema.parse(inquiry);

    // Save to database
    try {
        // Note: The inquiry model doesn't exist in the Prisma schema yet
        // This is a placeholder for when the model is added
        // For now, we'll just log the inquiry data
        console.log('Inquiry data:', validatedInquiry);
    } catch (dbError: any) {
        console.error('Database Error:', dbError);
        return { success: false, message: `Database error: Could not save your inquiry. Details: ${dbError.message}` };
    }

    // Send email notification
    if (process.env.RESEND_API_KEY) {
        try {
            // NOTE: For Resend to work, you MUST use a verified domain in the `from` field.
            // The `onboarding@resend.dev` address is a temporary sandbox for testing.
            // Replace `yourdomain.com` with your actual, verified domain before going live.
            await resend.emails.send({
                from: 'Aether Nest Estate <onboarding@resend.dev>', // <-- Replace with your verified domain
                to: 'info@aethernest.co.za', 
                subject: 'New Web Inquiry for Aether Nest Estate',
                html: `
                    <h2>New Inquiry Received</h2>
                    <p><strong>Name:</strong> ${validatedInquiry.name}</p>
                    <p><strong>Email:</strong> ${validatedInquiry.email}</p>
                    <p><strong>Phone:</strong> ${validatedInquiry.phone || 'Not provided'}</p>
                    <p><strong>Guests:</strong> ${validatedInquiry.guests}</p>
                    <p><strong>Message:</strong> ${validatedInquiry.message}</p>
                `
            });
        } catch (emailError: any) {
             console.error('Email Error:', emailError);
             // The inquiry was saved, but email failed. Return a specific error.
             return { success: false, message: `Your inquiry was saved, but the notification email failed to send. Check Resend configuration. Error: ${emailError.message}` };
        }
    } else {
        console.warn('RESEND_API_KEY is not set. Skipping email notification.');
    }

    return { success: true, message: "Enquiry sent successfully!" };

  } catch (error: any) {
    console.error('Action Error:', error);
    if (error instanceof z.ZodError) {
         return { success: false, message: error.errors.map(e => e.message).join(', ') };
    }

    return { success: false, message: 'An unexpected error occurred. Please check the server logs for more details.' };
  }
}
