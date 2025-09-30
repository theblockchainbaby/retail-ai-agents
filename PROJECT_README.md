# RetailFlow AI - Intelligent Retail Pickup Coordination System

## Project Overview

RetailFlow AI is a comprehensive 7-agent automation system designed to streamline retail pickup operations through intelligent coordination, real-time monitoring, and automated customer communication. The system leverages n8n workflows, OpenAI GPT models, and Google Sheets integration to provide enterprise-grade retail automation.

## System Architecture

### Master Coordination Hub
- **File**: `master-coordination-workflow.json`
- **Purpose**: Central orchestrator for all 7 AI agents
- **Capabilities**: System health monitoring, load balancing, manual override, performance analytics
- **Triggers**: Scheduled health checks, manual order processing, system status updates

### Agent Ecosystem
1. **Order Detection Agent** - Email monitoring and AI order analysis
2. **Inventory Validation Agent** - Real-time inventory validation with API integration
3. **Store Capacity Management Agent** - Store workload management and scheduling optimization
4. **Store Alert Dispatcher Agent** - Multi-channel store notification system
5. **Customer Communication Agent** - Customer notification and follow-up management
6. **Analytics Optimization Agent** - Business intelligence and performance analytics
7. **Master Coordination Agent** - System orchestration and health monitoring

## Technical Specifications

### Platform Requirements
- **Automation Platform**: n8n (Node-based workflow automation)
- **AI Provider**: OpenAI (GPT-4o-mini model recommended)
- **Data Storage**: Google Sheets integration
- **Communication**: Webhook-based inter-agent communication
- **Monitoring**: Real-time health checks and performance analytics

### Configuration Details

#### OpenAI Integration
- **Model**: gpt-4o-mini
- **Temperature**: 0.1 (for consistent responses)
- **Max Tokens**: 1500
- **Credential Name**: RetailFlow AI OpenAI

#### Google Sheets Integration
- **Order Log Sheet**: `17QXKZqvi76_Io4Yss6boyV1w88j8x-lJl4uJ2Ke3BKw`
- **Alert Log Sheet**: `1ob_UX2ViqQxhns-Add6_McXuowdJu_9_me0uGUmDu3c`
- **Communication Log Sheet**: `1aO_Md71bctwm0_GnX76PeaCkOw6kgWEsOEgGZ_bwmFI`
- **System Health Log Sheet**: `1xME6v32k3SgckJPpQn37JqHAq5gWRQ0vRlGUC6mB3CM`
- **Credential Name**: RetailFlow AI Sheets Logger

#### Customer Configuration
- **Primary Customer Email**: yorksims@gmail.com
- **Store Location**: RetailFlow Store #001
- **Default Urgency Level**: High
- **Pickup Time Window**: Within 1 hour

## Webhook Endpoints

### System Status Updates
- **Endpoint**: `/webhook/system-status-webhook`
- **Method**: POST
- **Purpose**: Trigger comprehensive system health analysis
- **Response Mode**: responseNode

### Manual Order Trigger
- **Endpoint**: `/webhook/manual-order-trigger`
- **Method**: POST
- **Purpose**: Process manual order overrides
- **Response Mode**: responseNode

### Agent Communication Endpoints
- **Inventory Validation**: `/webhook/inventory-validation-webhook`
- **Capacity Management**: `/webhook/capacity-management-webhook`
- **Store Alert**: `/webhook/store-alert-webhook`
- **Customer Communication**: `/webhook/customer-comm-webhook`
- **Order Detection**: `/webhook/order-detection-webhook`
- **Analytics Dashboard**: `/webhook/analytics-dashboard-webhook`

## Usage Instructions

### Triggering System Status Check
```bash
curl -X POST http://localhost:5678/webhook-test/system-status-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "trigger_type": "status_check",
    "requested_by": "yorksims@gmail.com",
    "system_component": "all_agents",
    "timestamp": "2025-08-13T12:00:00.000Z",
    "priority": "normal"
  }'
```

### Triggering Manual Order
```bash
curl -X POST http://localhost:5678/webhook-test/manual-order-trigger \
  -H "Content-Type: application/json" \
  -d '{
    "trigger_type": "manual_order",
    "order_number": "RF-MANUAL-001",
    "customer_email": "yorksims@gmail.com",
    "store_location": "RetailFlow Store #001",
    "pickup_time_requested": "within 1 hour",
    "items": [
      {
        "sku": "RF001",
        "name": "Premium Product Bundle",
        "quantity": 2
      }
    ],
    "urgency_level": "high",
    "source": "manual_trigger"
  }'
```

## System Monitoring

### Health Check Metrics
- **Order Detection Performance**: Total orders, recent orders (24h), average confidence score
- **Alert Dispatch Efficiency**: Total alerts, recent alerts (24h), high priority percentage
- **Customer Communication Stats**: Total communications, recent communications (24h), immediate communication percentage
- **Overall System Status**: Operational status across all 7 agents

### Automated Monitoring
- **Health Checks**: Every 2 minutes via scheduled trigger
- **Performance Analytics**: Every 6 hours via scheduled trigger
- **Issue Detection**: Automatic admin notifications for system irregularities
- **Slack Integration**: Real-time status updates to #retailflow-ai-system channel

## Response Formats

### Successful Execution Response
```json
{
  "status": "success",
  "message": "RetailFlow AI Master coordination executed successfully",
  "trigger_type": "manual",
  "order_processed": true,
  "actions_taken": {
    "health_monitoring": true,
    "manual_order_processed": true,
    "agents_triggered": ["inventory_validation", "capacity_management", "store_alert", "customer_comm"],
    "ai_coordination": "completed"
  },
  "agents_coordinated": 7,
  "system_name": "RetailFlow AI",
  "customer_email": "yorksims@gmail.com"
}
```

## File Structure

```
retail-ai-agents/
├── workflows/
│   ├── master-coordination-workflow.json
│   ├── master-coordination-workflow-fixed.json
│   ├── master-coordination-workflow-simple.json
│   ├── order-detection-agent.json
│   ├── inventory-validation-agent.json
│   ├── store-capacity-management-agent.json
│   ├── store-alert-dispatcher-agent.json
│   ├── customer-communication-agent.json
│   ├── analytics-optimization-agent.json
│   └── combined-n8n-export.json
└── README.md
```

## Deployment Notes

### Prerequisites
1. n8n instance running on localhost:5678
2. OpenAI API key configured
3. Google Sheets API credentials configured
4. SMTP credentials for email notifications (optional)
5. Slack API credentials for team notifications (optional)

### Import Instructions
1. Import the master coordination workflow first
2. Configure OpenAI credentials as "RetailFlow AI OpenAI"
3. Configure Google Sheets credentials as "RetailFlow AI Sheets Logger"
4. Update Google Sheet IDs in workflow configurations
5. Test webhook endpoints before production deployment

### Production Considerations
- Monitor Google Sheets API quotas
- Implement proper error handling for external API failures
- Set up backup notification channels
- Configure appropriate rate limiting for webhook endpoints
- Ensure OpenAI API usage stays within billing limits

## Troubleshooting

### Common Issues
- **"No execution data available"**: Normal for nodes that haven't been executed yet
- **Agent type errors**: Ensure agent type is set to "conversationalAgent"
- **Webhook timeout**: Check n8n instance status and network connectivity
- **Google Sheets permissions**: Verify OAuth2 credentials have proper scope access

### Support
For technical support or system modifications, refer to the n8n documentation and OpenAI API guidelines. All workflow configurations are stored in JSON format for easy backup and restoration.

## Version History
- **v2.0**: Complete 7-agent system with health monitoring and Google Sheets integration
- **v1.0**: Initial master coordination workflow implementation

## License
Internal use only - RetailFlow AI System

## Contact
Primary Administrator: yorksims@gmail.com
System Name: RetailFlow AI
Last Updated: August 13, 2025
