const express = require('express');
const ProjectApi = require('../services/projectApi');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const api = new ProjectApi();
        const rawProjects = await api.getProjects() || [];

        const projects = [];
        
        for (const proj of rawProjects) {
            try {
                const details = await api.getProjectDetails(proj.id);
                
                // Only include projects that have Engineering labor type
                const engineeringLabor = details.laborTypes?.find(lt => lt.name === "Engineering");
                if (!engineeringLabor) continue;
                
                // Get the total time allocated for Engineering work
                const allowedSeconds = engineeringLabor.totalTimeInSeconds || 0;
                const allowedHours = allowedSeconds / 3600.0;

                // Get Brandon's worked time for this project
                const timesheets = await api.getTimesheet(proj.id);
                const workedMinutes = timesheets.timeEntries
                    ?.filter(t => t.resource === "Brandon Carey")
                    ?.reduce((sum, t) => sum + (t.hoursWorkedInMinutes || 0), 0) || 0;
                const workedHours = workedMinutes / 60.0;

                projects.push({
                    name: proj.name,
                    allowedHours: Math.round(allowedHours * 100) / 100,
                    workedHours: Math.round(workedHours * 100) / 100
                });
            } catch (error) {
                console.error(`Error processing project ${proj.id}:`, error.message);
            }
        }

        res.render('index', { projects });
    } catch (error) {
        console.error('Error fetching projects:', error.message);
        res.render('index', { projects: [] });
    }
});

module.exports = router;