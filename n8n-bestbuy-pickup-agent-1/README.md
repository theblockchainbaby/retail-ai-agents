# n8n Best Buy Pickup Agent System

This project is designed to address the pickup notification lag issue at Best Buy by implementing an AI agent system that automates order detection, store alerts, and customer communication.

## Project Overview

The n8n Best Buy Pickup Agent System consists of four main workflows:

1. **Order Detection Agent**: Monitors Gmail for Best Buy order confirmations, analyzes email content using AI, and extracts order details. It integrates with other agents when pickup orders are detected.

2. **Store Alert Dispatcher Agent**: Implements a multi-channel alert system that prioritizes notifications and integrates with the Best Buy API to fetch store details. It utilizes AI strategies for optimal staff notification.

3. **Customer Communication Agent**: Manages proactive updates to customers, follows up on order status, and personalizes messages based on order details. It includes store information for pickup instructions.

4. **Master Coordination Workflow**: Conducts system monitoring checks, provides a manual override webhook, tracks analytics, and sends admin alerts for system issues.

## Setup Instructions

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd n8n-bestbuy-pickup-agent
   ```

2. **Install Dependencies**: 
   ```
   npm install
   ```

3. **Configure Credentials**: 
   Update the credentials in the `credentials` directory with your Best Buy API, email service, and SMS service details.

4. **Environment Configuration**: 
   Modify the `config/environment.json` file to include your API keys and service URLs.

5. **Run Workflows**: 
   Start the n8n instance and activate the workflows to begin monitoring and notifications.

## Usage Guidelines

- Ensure that the email service is properly configured to monitor for order confirmations.
- Regularly check the logs for any issues with the workflows.
- Use the documentation in the `docs` directory for detailed information on each workflow and API integration.

## Contribution

Contributions to improve the system are welcome. Please submit a pull request or open an issue for discussion.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.