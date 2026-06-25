import { NextRequest, NextResponse } from 'next/server';
import { createLeadSchema } from '@/lib/validations/leads';
import { createLead, sendLeadNotification } from '@/lib/services/lead-service';
import { headers } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const headersList = await headers();

    // Add server-side tracking data
    const enrichedData = {
      ...body,
      landingPage: headersList.get('referer') || undefined,
      ipAddress: headersList.get('x-forwarded-for') || undefined,
      userAgent: headersList.get('user-agent') || undefined,
    };

    // Validate the data
    const validationResult = createLeadSchema.safeParse(enrichedData);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const leadData = validationResult.data;

    // Create the lead (handles missing database gracefully)
    const lead = await createLead(leadData);

    // Send email notification (handles missing Resend gracefully)
    await sendLeadNotification(leadData);

    return NextResponse.json(
      { success: true, message: 'Lead submitted successfully', leadId: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Lead submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit lead' },
      { status: 500 }
    );
  }
}
