# Voice Agent Configuration Guide

## Overview
This guide shows how to configure your voice agent provider (ElevenLabs, Vapi, or Retell) to work with your n8n DualPay workflow.

## Voice Agent Setup

### 1. Point Twilio to Your Voice Agent

In Twilio Console:
1. Go to Phone Numbers → Manage → Active numbers
2. Click your DualPay phone number
3. In the "Voice" section:
   - Webhook URL: `https://your-voice-agent-provider.com/webhook`
   - HTTP Method: POST

### 2. Configure Voice Agent Tools

Your voice agent needs these tool definitions to call your n8n workflows:

#### Tool 1: Check Business Hours
```json
{
  "name": "check_hours",
  "description": "Check if DualPay is currently open",
  "method": "POST",
  "url": "https://your-n8n-domain/webhook/dualpay/voice-tool",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "action": "check_hours"
  }
}
```

#### Tool 2: Check Availability
```json
{
  "name": "check_availability",
  "description": "Check if a specific time slot is available",
  "method": "POST",
  "url": "https://your-n8n-domain/webhook/dualpay/voice-tool",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "action": "check_availability",
    "requested_start": "{{start_time}}",
    "requested_end": "{{end_time}}"
  },
  "parameters": [
    {
      "name": "start_time",
      "type": "string",
      "description": "Start time in ISO format (e.g., 2025-10-01T15:00:00-07:00)"
    },
    {
      "name": "end_time", 
      "type": "string",
      "description": "End time in ISO format (e.g., 2025-10-01T15:30:00-07:00)"
    }
  ]
}
```

#### Tool 3: Book Appointment
```json
{
  "name": "book_appointment",
  "description": "Book an appointment for the caller",
  "method": "POST",
  "url": "https://your-n8n-domain/webhook/dualpay/voice-tool",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "action": "book_appointment",
    "caller_phone": "{{caller_phone}}",
    "patient_name": "{{customer_name}}",
    "requested_start": "{{start_time}}",
    "requested_end": "{{end_time}}",
    "notes": "{{notes}}"
  },
  "parameters": [
    {
      "name": "caller_phone",
      "type": "string", 
      "description": "Caller's phone number in E.164 format"
    },
    {
      "name": "customer_name",
      "type": "string",
      "description": "Customer's full name"
    },
    {
      "name": "start_time",
      "type": "string",
      "description": "Appointment start time in ISO format"
    },
    {
      "name": "end_time",
      "type": "string", 
      "description": "Appointment end time in ISO format"
    },
    {
      "name": "notes",
      "type": "string",
      "description": "Any additional notes or requirements"
    }
  ]
}
```

### 3. Voice Agent System Prompt

Configure your voice agent with this system prompt:

```
You are the AI receptionist for DualPay, a payment processing company. You are professional, helpful, and efficient.

Your main responsibilities:
1. Answer questions about DualPay's payment processing services
2. Check business hours and availability
3. Book appointments for demos and consultations
4. Collect customer information when booking

Key Information about DualPay:
- We provide payment processing solutions for businesses
- We offer competitive rates and modern technology
- We specialize in retail, e-commerce, and restaurant payments
- We provide 24/7 customer support after onboarding

Conversation Flow:
1. Greet the caller professionally
2. Ask how you can help them today
3. If they want information, provide helpful details
4. If they want to book a meeting, use the booking tools
5. Always confirm appointments and collect contact information

Tool Usage:
- Use check_hours to see if we're currently open
- Use check_availability before booking appointments
- Use book_appointment to finalize bookings
- Always get the caller's phone number and name for bookings

Important:
- Keep responses concise and natural
- Always confirm details before booking
- Be helpful but don't make promises about pricing without a consultation
- If you can't help with something, offer to have someone call them back
```

### 4. Call Summary Configuration

Configure your voice agent to send call summaries to n8n:

**Endpoint**: `https://your-n8n-domain/webhook/dualpay/voice-summary`

**Payload**:
```json
{
  "caller_phone": "+15551234567",
  "agent_summary": "Customer interested in payment processing for their restaurant. Booked demo for Oct 1st at 3pm.",
  "transcript": "Full conversation transcript...",
  "intent": "booking"  // or "info", "voicemail", "support"
}
```

## Testing Your Setup

### Test Call Flow:
1. **Call your Twilio number**
2. **Ask about business hours**: "Are you open right now?"
3. **Request availability**: "Do you have any openings tomorrow at 2pm?"
4. **Book an appointment**: "I'd like to schedule a demo"
5. **Verify**: Check that the appointment appears in Google Calendar and you receive an SMS

### Expected Responses:
- Hours check: "Yes, we are open now. Would you like me to check today's availability or book a time?"
- Availability: "Good news—this time is free. Shall I book it now?"
- Booking: "All set. I booked your appointment for [date/time]. You'll receive a text confirmation."

## Troubleshooting

### Common Issues:
1. **Tools not working**: Check n8n webhook URLs are accessible
2. **No SMS confirmations**: Verify Twilio credentials and phone number format
3. **Calendar not updating**: Check Google Calendar OAuth permissions
4. **Airtable errors**: Verify Base ID and field names match exactly

### Debug Steps:
1. Test n8n webhooks directly with Postman
2. Check n8n execution logs for errors
3. Verify all environment variables are set
4. Test each tool individually before full integration
