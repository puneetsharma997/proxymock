// src/docs/stats.swagger.js

/**
 * @swagger
 * tags:
 *   name: Stats
 *   description: Project overview statistics for the dashboard (Requires Authentication)
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/stats:
 *   get:
 *     summary: Get overview stats for a specific project (last 24 hours)
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID (e.g., prj_ea9e2f35)
 *     responses:
 *       200:
 *         description: Stats retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     requestsToday:
 *                       type: integer
 *                       description: Total mock API calls received in the last 24 hours
 *                       example: 4289
 *                     activeEndpoints:
 *                       type: integer
 *                       description: Total active (non-deleted) mock rules configured
 *                       example: 12
 *                     errorRate:
 *                       type: number
 *                       format: float
 *                       description: Percentage of 4xx and 5xx responses (2 decimal places)
 *                       example: 0.32
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found or access denied
 */