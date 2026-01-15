// Mock API service for future backend integration
// All functions return simulated data with promises

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const api = {
    // Posts
    async getPosts() {
        await delay(300);
        return {
            success: true,
            data: []
        };
    },

    async createPost(postData) {
        await delay(500);
        return {
            success: true,
            data: { id: Date.now(), ...postData }
        };
    },

    // Chats
    async getChats() {
        await delay(300);
        return {
            success: true,
            data: []
        };
    },

    async getChatMessages(chatId) {
        await delay(300);
        return {
            success: true,
            data: []
        };
    },

    async sendMessage(chatId, message) {
        await delay(400);
        return {
            success: true,
            data: { id: Date.now(), ...message }
        };
    },

    // Notifications
    async getNotifications() {
        await delay(300);
        return {
            success: true,
            data: []
        };
    },

    // Period Tracker
    async getPeriodData() {
        await delay(300);
        return {
            success: true,
            data: {
                cycleLength: 28,
                lastPeriodStart: new Date()
            }
        };
    },

    async saveMoodEntry(date, mood, pain) {
        await delay(400);
        return {
            success: true,
            data: { date, mood, pain }
        };
    },

    // GlowUp
    async getGlowItems(category) {
        await delay(300);
        return {
            success: true,
            data: []
        };
    }
};

export default api;
