const axios = require('axios');

class ProjectApi {
    constructor() {
        this.baseURL = process.env.API_BASE_URL;
        this.headers = {
            'X-API-Key': process.env.API_KEY,
            'Authorization': process.env.AUTHORIZATION_HEADER
        };
    }

    async getProjects() {
        try {
            const response = await axios.get(`${this.baseURL}/Projects/GetProjects`, {
                params: {
                    includeTotalCount: true,
                    page: 1,
                    pageSize: 100
                },
                headers: this.headers
            });
            return response.data.projects;
        } catch (error) {
            console.error('Error fetching projects:', error.message);
            return [];
        }
    }

    async getProjectDetails(id) {
        try {
            const response = await axios.get(`${this.baseURL}/Projects/GetProject`, {
                params: { id },
                headers: this.headers
            });
            return response.data;
        } catch (error) {
            console.error(`Error fetching project details for ID ${id}:`, error.message);
            return {};
        }
    }

    async getTimesheet(id) {
        try {
            const response = await axios.get(`${this.baseURL}/TimeEntries/GetTimeEntries`, {
                params: { projectIds: id },
                headers: this.headers
            });
            return response.data;
        } catch (error) {
            console.error(`Error fetching timesheet for project ID ${id}:`, error.message);
            return { timeEntries: [] };
        }
    }
}

module.exports = ProjectApi;