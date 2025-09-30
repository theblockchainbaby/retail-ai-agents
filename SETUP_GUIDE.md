# DualPay Voice Agent Setup Guide (Twilio + Calendar + Airtable)

## Overview
This guide sets up a professional AI voice receptionist for DualPay using:
- **Twilio** for phone calls and SMS
- **Google Calendar** for appointment booking
- **Airtable** for contact management and call logging
- **n8n** as the backend automation platform
- **Voice Agent Provider** (ElevenLabs/Vapi/Retell) for AI conversations

## Prerequisites
- n8n instance (cloud or self-hosted)
- Twilio account with phone number
- Google Calendar account
- Airtable account
- Voice agent provider account (ElevenLabs/Vapi/Retell)
- Slack workspace (optional, for notifications)

## Step 1: Set up Twilio

1. **Sign up for Twilio** at https://console.twilio.com
2. **Purchase a phone number** with Voice capabilities
3. **Get your credentials**:
   - Account SID
   - Auth Token
   - Phone number (in E.164 format, e.g., +19165550123)

## Step 2: Set up Airtable Base

1. **Create a new Airtable base** called "DualPay Voice Agent"
2. **Create two tables**:

### Contacts Table
- **Phone** (Single line text) - Primary field
- **Name** (Single line text)
- **LastIntent** (Single line text)
- **Notes** (Long text)

### Call Logs Table
- **Phone** (Single line text)
- **Intent** (Single line text)
- **Summary** (Long text)
- **Transcript** (Long text)
- **Timestamp** (Date & time)

3. **Get your Airtable credentials**:
   - Base ID (from the URL: app**XXXXXXXXXXXXXX**)
   - API key (from Account → API)

## Step 3: Set up Google Calendar

1. **Create a dedicated calendar** for DualPay appointments
2. **Get the Calendar ID**:
   - Go to Calendar Settings → Your calendar → Calendar ID
   - Copy the calendar ID (looks like: `abc123@group.calendar.google.com`)
3. **Set up OAuth credentials** in Google Cloud Console:
   - Enable Google Calendar API
   - Create OAuth 2.0 credentials
   - Add your n8n domain to authorized redirect URIs

## Step 4: Import n8n Workflow

1. **Open your n8n instance**
2. **Import the workflow**:
   - Click "Import from file"
   - Upload `dualpay-voice-tools-workflow.json`
3. **The workflow includes**:
   - `/dualpay/voice-tool` - For voice agent tool calls
   - `/dualpay/voice-summary` - For call logging

## Step 5: Configure n8n Credentials

### Twilio Credentials
1. In n8n: Settings → Credentials → Add → Twilio
2. Enter Account SID and Auth Token
3. Save as "Twilio API"

### Google Calendar Credentials
1. In n8n: Settings → Credentials → Add → Google Calendar OAuth2
2. Follow OAuth flow to connect your Google account
3. Save as "Google Calendar API"

### Airtable Credentials
1. In n8n: Settings → Credentials → Add → Airtable
2. Enter your API key
3. Save as "Airtable API"

### Slack Credentials (Optional)
1. In n8n: Settings → Credentials → Add → Slack
2. Follow OAuth flow
3. Save as "Slack API"

## Step 6: Set Environment Variables

In your n8n instance, set these environment variables:

```bash
# Twilio
TWILIO_FROM=+19165550123  # Your Twilio phone number

# Google Calendar
GCAL_CAL_ID=abc123@group.calendar.google.com  # Your calendar ID

# Business Hours (adjust for your timezone)
BIZ_TZ=America/Los_Angeles
BIZ_OPEN_HOUR=9
BIZ_CLOSE_HOUR=17
BIZ_CLOSED_DAYS=0,6  # 0=Sunday, 6=Saturday

# Slack (optional)
SLACK_CHANNEL_ID=#dualpay-calls
```

## Step 7: Update Workflow Configuration

1. **Open the imported workflow**
2. **Update Airtable nodes**:
   - Replace `appXXXXXXXXXXXXXX` with your actual Airtable Base ID
3. **Update credential references**:
   - Make sure all nodes point to your saved credentials
4. **Activate the workflow**

## Workflow Components

### 1. Telegram Webhook
- Receives messages and voice notes from Telegram
- Endpoint: `/webhook/telegram-webhook`

### 2. Message Parser
- Handles text messages and voice files
- Extracts user info and message content

### 3. Voice Processing
- Downloads voice files from Telegram
- Uses OpenAI Whisper for speech-to-text conversion

### 4. AI Agent (GPT-4)
- Processes user queries with DualPay context
- Can call tools like web search
- Generates intelligent responses

### 5. Web Search Tool
- Uses Serper API for real-time web searches
- Provides current information to the AI

### 6. Response Generation
- Creates both text and voice responses
- Uses OpenAI TTS for voice synthesis
- Sends responses back to Telegram

## Customization Options

### Modify AI Prompt
Edit the system message in the "AI Receptionist" node to:
- Add DualPay-specific information
- Adjust tone and personality
- Include pricing or service details

### Add Contact Storage
Consider adding Airtable or database nodes to:
- Store customer contact information
- Track conversation history
- Personalize future interactions

### Extend Handoff Logic
Modify the "Check for Handoff" node to:
- Add more trigger keywords
- Implement business hours logic
- Route to different team members

## Next Steps

1. **Test thoroughly** with various message types
2. **Monitor performance** and adjust AI prompts
3. **Add voice capabilities** using Vapi or Twilio Media Streams
4. **Implement contact storage** for better customer experience
5. **Add calendar integration** for appointment booking

## Troubleshooting

### Common Issues
- **Webhook not receiving**: Check Twilio webhook URL configuration
- **AI not responding**: Verify OpenAI credentials and API limits
- **Slack notifications failing**: Check Slack app permissions

### Debug Tips
- Use n8n's execution log to trace message flow
- Test individual nodes with sample data
- Monitor Twilio webhook logs for delivery issues
