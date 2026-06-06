import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { propertyType, concerns, services, name, phone, email, address, message } = body;

    // Basic validation
    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    // In a real application, this would:
    // 1. Send an email notification
    // 2. Store in a CRM/database
    // 3. Send an SMS confirmation
    
    // For now, log the quote request
    console.log('=== New Quote Request ===');
    console.log('Property Type:', propertyType);
    console.log('Concerns:', concerns);
    console.log('Services:', services);
    console.log('Name:', name);
    console.log('Phone:', phone);
    console.log('Email:', email);
    console.log('Address:', address);
    console.log('Message:', message);
    console.log('========================');

    return NextResponse.json({ success: true, message: 'Quote request received' });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
