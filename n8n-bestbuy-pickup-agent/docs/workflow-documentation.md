# Workflow Documentation for Best Buy Pickup Agent System

## Overview
This document provides an overview of the workflows implemented in the Best Buy Pickup Agent System. Each workflow is designed to address specific aspects of the pickup notification lag issue, ensuring timely communication and efficient operations.

### 1. Order Detection Agent
- **Purpose**: Monitors Gmail for Best Buy order confirmations and extracts relevant order details.
- **Triggers**: 
  - Gmail trigger for new emails matching Best Buy order confirmation criteria.
- **Key Features**:
  - Utilizes AI to analyze email content.
  - Extracts order details such as order number, items, and customer information.
  - Integrates with other agents when pickup orders are detected.

### 2. Store Alert Dispatcher Agent
- **Purpose**: Manages the alert system for store staff regarding new pickups.
- **Triggers**:
  - Activated by the Order Detection Agent upon detecting a new pickup order.
- **Key Features**:
  - Multi-channel alert system (email, SMS).
  - Implements priority logic for notifications based on order urgency.
  - Integrates with the Best Buy API to fetch store details.
  - Incorporates AI strategies for optimal staff notification.

### 3. Customer Communication Agent
- **Purpose**: Provides proactive updates to customers about their order status.
- **Triggers**:
  - Activated by the Order Detection Agent or Store Alert Dispatcher Agent.
- **Key Features**:
  - Manages follow-up logic for order status updates.
  - Personalizes messages based on order details.
  - Includes store information for pickup instructions.

### 4. Master Coordination Workflow
- **Purpose**: Oversees the entire system, ensuring smooth operation and monitoring.
- **Triggers**:
  - Scheduled checks for system health and performance.
- **Key Features**:
  - Runs system monitoring checks.
  - Provides a manual override webhook for emergency situations.
  - Tracks analytics for performance evaluation.
  - Sends admin alerts for any system issues detected.

## Conclusion
The workflows in the Best Buy Pickup Agent System are designed to enhance the efficiency of order pickups and improve customer communication. Each agent plays a crucial role in addressing the notification lag issue, ensuring that both store staff and customers are kept informed in a timely manner.