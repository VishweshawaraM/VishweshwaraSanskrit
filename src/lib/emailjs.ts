import emailjs from '@emailjs/browser';

/** Resolves true only when the email really went out. */
export const sendNotificationEmail = async (data: any): Promise<boolean> => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'acharya@vishweshwarasanskrit.com';

  if (!serviceId || !templateId || !publicKey) {
    console.warn('EmailJS environment variables are missing. Skipping email notification.');
    return false;
  }

  // Reply-To: the student's email when it looks valid, otherwise the admin inbox,
  // so pressing Reply in Gmail goes to the student. The EmailJS template's
  // "Reply To" field must be set to {{reply_to}}.
  const studentEmail = (data.email || '').trim();
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail) ? studentEmail : adminEmail;

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: adminEmail,
        from_name: data.name || 'Unknown',
        from_email: data.email || 'No email provided',
        reply_to: replyTo,
        phone: data.phone || 'N/A',
        subject: data.subject || 'New Inquiry',
        timezone: data.timezone || 'Unknown',
        background: data.background || 'N/A',
        message: data.message || 'No message provided'
      },
      publicKey
    );
    return true;
  } catch (error) {
    console.error('Failed to send email via EmailJS', error);
    return false;
  }
};
