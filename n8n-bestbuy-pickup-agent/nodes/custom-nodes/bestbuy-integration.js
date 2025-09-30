// This file defines custom nodes for integrating with the Best Buy API. 
// It includes functions for fetching order details and store information.

const axios = require('axios');

class BestBuyIntegration {
    constructor(credentials) {
        this.apiKey = credentials.apiKey;
        this.baseUrl = 'https://api.bestbuy.com/v1';
    }

    async fetchOrderDetails(orderId) {
        const url = `${this.baseUrl}/orders/${orderId}.json?apiKey=${this.apiKey}`;
        try {
            const response = await axios.get(url);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching order details: ${error.message}`);
        }
    }

    async fetchStoreInformation(storeId) {
        const url = `${this.baseUrl}/stores/${storeId}.json?apiKey=${this.apiKey}`;
        try {
            const response = await axios.get(url);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching store information: ${error.message}`);
        }
    }
}

module.exports = BestBuyIntegration;