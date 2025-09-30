# GitHub Upload Instructions

## Files to Upload to theblockchainbaby/retail-ai-agents Repository

### Core Workflow Files
1. `dualpay-ai-receptionist-workflow.json` - SMS receptionist workflow
2. `dental-agent-workflow.json` - Dental appointment workflow (export from n8n)

### Documentation
- `README.md` - Project overview and setup instructions
- `config/settings.json` - Configuration file

## Upload Steps

### Option 1: Using GitHub Web Interface
1. Go to https://github.com/theblockchainbaby/retail-ai-agents
2. Click "Add file" → "Upload files"
3. Drag and drop the workflow JSON files
4. Add commit message: "Add AI agent workflows with ElevenLabs voice integration"
5. Click "Commit changes"

### Option 2: Using Git Commands
```bash
cd /Users/york/Desktop/retail-ai-agents
git init
git add .
git commit -m "Add AI agent workflows with ElevenLabs voice integration"
git remote add origin https://github.com/theblockchainbaby/retail-ai-agents.git
git branch -M main
git push -u origin main
```

### Option 3: Using GitHub CLI
```bash
cd /Users/york/Desktop/retail-ai-agents
gh repo create theblockchainbaby/retail-ai-agents --public
git add .
git commit -m "Add AI agent workflows with ElevenLabs voice integration"
git push -u origin main
```

## Test Commands for Documentation

### DualPay SMS Receptionist Test
```bash
curl -X POST "https://dualpay.app.n8n.cloud/webhook/ai-receptionist-sms" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "From=%2B19184700208" \
  -d "To=%2B18884118568" \
  -d "Body=I need help with my DualPay payment processing account"
```

### Dental Agent Test
```bash
curl -X POST "https://dualpay.app.n8n.cloud/webhook-test/dental-webhook" \
  -H "Content-Type: application/json" \
  -d '{"message":"I need to schedule a dental cleaning appointment for next Tuesday at 2pm"}'
```

## Working Features Confirmed
- ✅ SMS message processing with Twilio
- ✅ AI-powered responses with OpenAI GPT-4
- ✅ ElevenLabs voice generation
- ✅ Appointment booking workflow
- ✅ Patient information capture
- ✅ Session management
- ✅ Human handoff detection
- ✅ Slack notifications

## Next Steps After Upload
1. Update webhook URLs in the README to match your n8n instance
2. Document your specific API credentials setup
3. Add screenshots of the n8n workflow diagrams
4. Create installation video/tutorial