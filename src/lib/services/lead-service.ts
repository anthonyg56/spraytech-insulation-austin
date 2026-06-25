import { db, isDatabaseConfigured } from '@/lib/database/client';
import { leads, type NewLead } from '@/lib/database/schemas/leads';
import { Resend } from 'resend';
import { siteConfig } from '@/lib/config';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

export function isEmailConfigured(): boolean {
  return resend !== null;
}

export async function createLead(data: NewLead) {
  if (!isDatabaseConfigured() || !db) {
    console.log('Database not configured - lead data:', data);
    return { id: `demo-${Date.now()}`, ...data };
  }

  const [lead] = await db.insert(leads).values(data).returning();
  return lead;
}

export async function sendLeadNotification(lead: NewLead) {
  if (!isEmailConfigured() || !resend) {
    console.log('Email not configured - would send notification for:', lead.name);
    return { success: true, skipped: true };
  }

  const { business, leads: leadConfig } = siteConfig;

  const serviceName = lead.service
    ? siteConfig.services.find(s => s.slug === lead.service)?.name || lead.service
    : 'Not specified';

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@example.com',
      to: leadConfig.notificationEmail,
      subject: `New Lead: ${lead.name} - ${serviceName}`,
      html: `
        <h1>New Lead from ${business.name}</h1>

        <h2>Contact Information</h2>
        <ul>
          <li><strong>Name:</strong> ${lead.name}</li>
          <li><strong>Email:</strong> ${lead.email}</li>
          <li><strong>Phone:</strong> ${lead.phone}</li>
          <li><strong>Preferred Contact:</strong> ${lead.preferredContact || 'Phone'}</li>
        </ul>

        <h2>Request Details</h2>
        <ul>
          <li><strong>Service:</strong> ${serviceName}</li>
          <li><strong>Urgency:</strong> ${lead.urgency || 'Normal'}</li>
          <li><strong>Message:</strong> ${lead.message || 'No message provided'}</li>
        </ul>

        <h2>Source Information</h2>
        <ul>
          <li><strong>Landing Page:</strong> ${lead.landingPage || 'Not tracked'}</li>
          <li><strong>Source:</strong> ${lead.source || 'Direct'}</li>
          ${lead.utmCampaign ? `<li><strong>Campaign:</strong> ${lead.utmCampaign}</li>` : ''}
        </ul>

        <hr>
        <p><em>This lead was submitted on ${new Date().toLocaleString()}</em></p>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error('Failed to send lead notification:', error);
    return { success: false, error };
  }
}
