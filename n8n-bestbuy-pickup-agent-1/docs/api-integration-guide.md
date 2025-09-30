# API Integration Guide for Best Buy Pickup Agent System

## Overview
This document serves as a guide for integrating with the Best Buy API within the n8n Best Buy Pickup Agent System. It outlines the available endpoints, authentication methods, and provides usage examples to facilitate seamless integration.

## Authentication
To access the Best Buy API, you must use the API key provided in the `credentials/bestbuy-api.json` file. Ensure that your requests include the API key in the headers.

### Example Header
```
Authorization: Bearer YOUR_API_KEY
```

## Endpoints

### 1. Fetch Order Details
- **Endpoint:** `GET /v1/orders/{orderId}`
- **Description:** Retrieves details for a specific order using the order ID.
- **Parameters:**
  - `orderId` (string): The ID of the order to fetch.
  
#### Example Request
```
GET https://api.bestbuy.com/v1/orders/123456789
```

#### Example Response
```json
{
  "orderId": "123456789",
  "status": "Ready for Pickup",
  "items": [
    {
      "sku": "123456",
      "name": "Product Name",
      "quantity": 1
    }
  ],
  "pickupLocation": {
    "storeId": "987",
    "address": "123 Best Buy St, City, State, ZIP"
  }
}
```

### 2. Fetch Store Details
- **Endpoint:** `GET /v1/stores/{storeId}`
- **Description:** Retrieves information about a specific store.
- **Parameters:**
  - `storeId` (string): The ID of the store to fetch.

#### Example Request
```
GET https://api.bestbuy.com/v1/stores/987
```

#### Example Response
```json
{
  "storeId": "987",
  "name": "Best Buy Store Name",
  "address": "123 Best Buy St, City, State, ZIP",
  "phone": "123-456-7890"
}
```

## Usage Examples
### Fetching Order Details
To fetch order details, make a GET request to the order details endpoint with the appropriate order ID.

### Fetching Store Information
To get store information, use the store details endpoint with the store ID.

## Error Handling
Ensure to handle errors gracefully. The API may return various HTTP status codes, such as:
- `200 OK`: Successful request.
- `404 Not Found`: The requested resource does not exist.
- `401 Unauthorized`: Invalid API key or missing authentication.

## Conclusion
This guide provides the necessary information to integrate with the Best Buy API effectively. For further assistance, refer to the API documentation provided by Best Buy or consult the project documentation.