const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const projectRoutes = require('./projectRoutes');
const ruleRoutes = require('./ruleRoutes');
const chaosRoutes = require('./chaosRoutes');
const statsRoutes = require('./statsRoutes');
const logRoutes = require('./logRoutes');

const API_V1 = '/api/v1';

// auth route
router.use(`${API_V1}/auth`, authRoutes);

// stats route (MUST be before projectRoutes to avoid /:projectId catching /:projectId/stats)
router.use(`${API_V1}/projects`, statsRoutes);

// logs route (MUST be before projectRoutes to avoid /:projectId catching /:projectId/logs)
router.use(`${API_V1}/projects`, logRoutes);

// projects route
router.use(`${API_V1}/projects`, projectRoutes);

// rules route (using only /projects to to handle /:projectId/rules)
router.use(`${API_V1}/projects`, ruleRoutes);

// rules route (using only /projects to to handle /:projectId/chaos)
router.use(`${API_V1}/projects`, chaosRoutes);


module.exports = router;