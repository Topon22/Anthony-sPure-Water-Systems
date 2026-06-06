import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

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

    // Save the quote request to the database
    const quote = await db.quote.create({
      data: {
        propertyType: propertyType || null,
        concerns: Array.isArray(concerns) ? concerns.join(', ') : concerns || null,
        services: Array.isArray(services) ? services.join(', ') : services || null,
        name,
        phone,
        email: email || null,
        address: address || null,
        message: message || null,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Quote request received',
      id: quote.id,
    });
  } catch (error) {
    console.error('Quote submission error:', error);
    return NextResponse.json(
      { error: 'Failed to process quote request' },
      { status: 500 }
    );
  }
}
