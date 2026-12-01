// src/docs/chaos.swagger.js

/**
 * @swagger
 * tags:
 *   name: Chaos
 *   description: Chaos engineering settings for mock endpoints (Requires Authentication)
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/chaos:
 *   get:
 *     summary: Get current chaos settings for a specific project
 *     tags: [Chaos]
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
 *         description: Chaos settings retrieved successfully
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
 *                     latencyEnabled:
 *                       type: boolean
 *                       example: false
 *                     errorRateEnabled:
 *                       type: boolean
 *                       example: false
 *                     emptyStateEnabled:
 *                       type: boolean
 *                       example: false
 *                     corsBlockingEnabled:
 *                       type: boolean
 *                       example: false
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found or access denied
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/chaos:
 *   put:
 *     summary: Update chaos settings for a specific project
 *     tags: [Chaos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID (e.g., prj_ea9e2f35)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               latencyEnabled:
 *                 type: boolean
 *                 description: Adds random 200-1000ms delay to responses
 *                 example: true
 *               errorRateEnabled:
 *                 type: boolean
 *                 description: 10% chance of returning a 500 Internal Server Error
 *                 example: true
 *               emptyStateEnabled:
 *                 type: boolean
 *                 description: Forces response body to be empty array [] or object {}
 *                 example: false
 *               corsBlockingEnabled:
 *                 type: boolean
 *                 description: Strips CORS headers to simulate browser blocking
 *                 example: false
 *     responses:
 *       200:
 *         description: Chaos settings updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Chaos settings updated successfully."
 *                 data:
 *                   type: object
 *       400:
 *         description: Validation failed or no fields provided
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found or access denied
 */