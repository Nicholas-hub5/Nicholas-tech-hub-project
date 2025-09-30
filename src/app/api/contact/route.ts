import { type NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, email, subject, message } = data;

    // Validate the input
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    // Here you would typically send an email or store the message
    // For example, using a service like SendGrid, AWS SES, or your own SMTP server
    
    // For now, we'll just log it (replace this with your actual email sending logic)
    console.log('Contact Form Submission:', {
      name,
      email,
      subject,
      message,
    });

    // Send success response
    return new Response(
      JSON.stringify({ message: 'Thank you for your message. I will get back to you soon!' }), 
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to send message. Please try again later.' }), 
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}
