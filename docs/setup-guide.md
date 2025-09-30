# Setup Guide - Best Buy AI Agent System

## 🚀 Quick Start Guide

Follow these steps to set up and deploy the complete AI agent system for Best Buy pickup notifications.

## 📋 Prerequisites

Before beginning the setup, ensure you have:

- **n8n instance** (self-hosted or cloud)
- **OpenAI API key** with GPT-4 access
- **Gmail account** with API access
- **Google Cloud Project** for Sheets and Gmail APIs
- **Slack workspace** with bot permissions
- **Twilio account** for SMS (optional)
- **Best Buy API access** (for store data)

## 🔧 Step 1: n8n Environment Setup

### Install Required n8n Nodes

Ensure your n8n instance has these nodes available:
```bash
# Core nodes (usually pre-installed)
- n8n-nodes-base.scheduleTrigger
- n8n-nodes-base.webhook
- n8n-nodes-base.httpRequest
- n8n-nodes-base.gmail
- n8n-nodes-base.googleSheets
- n8n-nodes-base.emailSend
- n8n-nodes-base.slack
- n8n-nodes-base.sms
- n8n-nodes-base.if
- n8n-nodes-base.set

# AI/LangChain nodes (may need installation)
- @n8n/n8n-nodes-langchain.agent
- @n8n/n8n-nodes-langchain.lmOpenAi
```

### Configure Environment Variables

In your n8n instance, set these environment variables:

```bash
# n8n Configuration
N8N_WEBHOOK_URL=https://your-n8n-instance.com

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key

# Best Buy APIs
BESTBUY_API_KEY=your-bestbuy-api-key
BESTBUY_ORDER_API_URL=https://api.bestbuy.com/v1/orders
BESTBUY_POS_API_URL=https://pos-api.bestbuy.com/v1
BESTBUY_API_TOKEN=your-bestbuy-internal-token
BESTBUY_POS_TOKEN=your-pos-system-token

# Gmail OAuth2
GMAIL_CLIENT_ID=your-gmail-oauth-client-id
GMAIL_CLIENT_SECRET=your-gmail-oauth-client-secret
GMAIL_REFRESH_TOKEN=your-gmail-refresh-token

# SMTP Email
SMTP_HOST=smtp.gmail.com
SMTP_USER=notifications@bestbuy.com
SMTP_PASSWORD=your-smtp-app-password

# Slack
SLACK_BOT_TOKEN=xoxb-your-slack-bot-token
SLACK_CLIENT_ID=your-slack-client-id
SLACK_CLIENT_SECRET=your-slack-client-secret

# SMS (Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Google Sheets
GOOGLE_SHEETS_CLIENT_ID=your-google-sheets-client-id
GOOGLE_SHEETS_CLIENT_SECRET=your-google-sheets-client-secret
GOOGLE_SHEETS_REFRESH_TOKEN=your-google-sheets-refresh-token
```

## 🔑 Step 2: API Credentials Setup

### OpenAI API Setup

1. Go to [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Create a new API key
3. Ensure you have GPT-4 access
4. Add the key to your environment variables

### Gmail API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Gmail API and Google Sheets API
4. Create OAuth2 credentials:
   ```
   - Application type: Web application
   - Authorized redirect URIs: https://your-n8n-instance.com/rest/oauth2-credential/callback
   ```
5. Download the credentials JSON
6. Use Google's OAuth2 Playground to get refresh token

### Google Sheets Setup

1. Create these Google Sheets:
   - `best_buy_order_log` - Order detection logs
   - `best_buy_alert_log` - Store alert logs  
   - `best_buy_customer_comm_log` - Customer communication logs
   - `best_buy_system_health_log` - System health metrics

2. Set up headers for each sheet:

**Order Log Headers:**
```
timestamp | order_number | customer_email | store_location | pickup_timeframe | urgency_level | confidence_score | items | email_id | email_received | alert_type | source | agents_triggered
```

**Alert Log Headers:**
```
timestamp | order_number | customer_email | store_id | store_name | priority_level | confidence_score | pickup_time_requested | alert_channels | items | preparation_instructions | source | agent
```

**Communication Log Headers:**
```
timestamp | order_number | customer_email | communication_type | store_id | store_name | urgency_level | confidence_score | estimated_ready_time | pickup_time_requested | items | message_sent | source | agent
```

**Health Log Headers:**
```
timestamp | total_orders_detected | recent_orders_24h | avg_confidence_score | total_alerts_sent | recent_alerts_24h | high_priority_percentage | total_customer_communications | recent_communications_24h | immediate_comm_percentage | overall_status | issues_detected | manual_trigger_used
```

### Slack Setup

1. Go to [Slack API](https://api.slack.com/apps)
2. Create a new app for your workspace
3. Add these OAuth scopes:
   ```
   chat:write
   chat:write.public
   channels:read
   groups:read
   ```
4. Install app to workspace
5. Create these channels:
   ```
   #bestbuy-order-alerts
   #bestbuy-ai-system
   #bestbuy-errors
   ```

### Best Buy API Setup

1. Register for [Best Buy API](https://developer.bestbuy.com)
2. Get your API key
3. Configure store lookup access
4. Set up internal POS system integration (if available)

## 📥 Step 3: Import Workflows

### Import Order

Import workflows in this specific order:

1. **Master Coordination Workflow** first
2. **Order Detection Agent**
3. **Store Alert Dispatcher Agent**  
4. **Customer Communication Agent**

### Import Process

1. In n8n, go to **Workflows** → **Import from File**
2. Select each JSON file from the `workflows/` directory
3. Configure credentials for each workflow
4. Test webhook endpoints

## 🔗 Step 4: Configure Credentials in n8n

### Create Credentials

In n8n **Settings** → **Credentials**, create:

1. **OpenAI** credential
   ```
   Type: OpenAI
   API Key: [Your OpenAI API Key]
   ```

2. **Gmail OAuth2** credential
   ```
   Type: Gmail OAuth2 API
   Client ID: [Your Gmail Client ID]
   Client Secret: [Your Gmail Client Secret]
   Refresh Token: [Your Gmail Refresh Token]
   ```

3. **Google Sheets OAuth2** credential
   ```
   Type: Google Sheets OAuth2 API
   Client ID: [Your Google Sheets Client ID]
   Client Secret: [Your Google Sheets Client Secret]
   Refresh Token: [Your Google Sheets Refresh Token]
   ```

4. **SMTP** credential
   ```
   Type: SMTP
   Host: smtp.gmail.com
   Port: 587
   User: [Your SMTP User]
   Password: [Your SMTP Password]
   ```

5. **Slack OAuth2** credential
   ```
   Type: Slack OAuth2 API
   Access Token: [Your Slack Bot Token]
   Client ID: [Your Slack Client ID]
   Client Secret: [Your Slack Client Secret]
   ```

6. **Twilio** credential (optional)
   ```
   Type: Twilio API
   Account SID: [Your Twilio Account SID]
   Auth Token: [Your Twilio Auth Token]
   ```

## ✅ Step 5: Test & Validate

### Test Each Workflow

1. **Order Detection Agent**
   ```
   - Send a test Best Buy pickup email to monitored account
   - Verify email is detected and analyzed by AI
   - Check that other agents are triggered
   ```

2. **Store Alert Dispatcher**
   ```
   - Use webhook test with sample order data
   - Verify multi-channel alerts are sent
   - Check store information is retrieved correctly
   ```

3. **Customer Communication Agent**
   ```
   - Use webhook test with customer order data
   - Verify immediate and follow-up emails are sent
   - Check timing calculations are accurate
   ```

4. **Master Coordination**
   ```
   - Verify health monitoring runs every 5 minutes
   - Test manual order trigger webhook
   - Check admin alerts for system issues
   ```

### Webhook Testing

Test webhooks with these sample payloads:

**Store Alert Webhook:**
```json
{
  "order_number": "BBY01-123456789",
  "customer_email": "test@example.com",
  "store_location": "New York, NY",
  "pickup_time_requested": "within 1 hour",
  "items": [
    {"name": "iPhone 15", "sku": "6507845"}
  ],
  "urgency_level": "high",
  "confidence_score": 0.95,
  "source": "test"
}
```

**Customer Communication Webhook:**
```json
{
  "order_number": "BBY01-123456789", 
  "customer_email": "test@example.com",
  "store_location": "New York, NY",
  "pickup_time_requested": "within 1 hour",
  "items": [
    {"name": "iPhone 15", "sku": "6507845"}
  ],
  "urgency_level": "high",
  "confidence_score": 0.95,
  "source": "test"
}
```

## 🚀 Step 6: Production Deployment

### Enable Workflows

1. Activate all four workflows
2. Verify scheduled triggers are running
3. Monitor webhook endpoints

### Configure Monitoring

1. Set up admin email notifications
2. Configure Slack alerts
3. Monitor Google Sheets logging
4. Set up uptime monitoring

### Performance Tuning

1. Adjust confidence thresholds based on accuracy
2. Optimize email check frequency
3. Configure timeout settings
4. Set up error handling

## 📊 Step 7: Monitor & Optimize

### Daily Monitoring

- Check system health logs
- Review confidence scores
- Monitor response times
- Validate alert delivery

### Weekly Analysis

- Analyze detection accuracy
- Review customer feedback
- Optimize AI prompts
- Update store contact information

### Monthly Optimization

- Review system performance metrics
- Update confidence thresholds
- Optimize notification strategies
- Plan system enhancements

## 🔧 Troubleshooting

### Common Issues

1. **Gmail API Quota Exceeded**
   ```
   Solution: Implement rate limiting or upgrade quota
   ```

2. **Low AI Confidence Scores**
   ```
   Solution: Refine AI prompts and training data
   ```

3. **Webhook Timeouts**
   ```
   Solution: Increase timeout settings and optimize workflows
   ```

4. **Missing Store Data**
   ```
   Solution: Verify Best Buy API key and store lookup logic
   ```

### Debug Mode

Enable debug mode by setting:
```bash
N8N_LOG_LEVEL=debug
```

### Logs and Analytics

Monitor these key metrics:
- Order detection rate
- AI confidence scores
- Alert delivery success
- Customer communication timing
- System uptime

## 🛡️ Security Best Practices

1. **Use OAuth2** for all external services
2. **Rotate API keys** regularly
3. **Monitor access logs** for unauthorized use
4. **Implement rate limiting** to prevent abuse
5. **Use HTTPS** for all webhook endpoints
6. **Encrypt sensitive data** in transit and at rest

## 📞 Support

For technical support:
- Check n8n logs for error details
- Review Google Sheets logs for system metrics
- Monitor Slack channels for real-time alerts
- Use manual trigger webhooks for testing

## 🎯 Success Metrics

After deployment, track these KPIs:

- **Order Detection Accuracy**: >95%
- **Response Time**: <2 minutes
- **Alert Delivery Success**: >98%
- **Customer Satisfaction**: Improved feedback
- **System Uptime**: >99.9%

---

This comprehensive setup guide ensures a successful deployment of the Best Buy AI Agent System for eliminating pickup notification delays.
