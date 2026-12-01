// src/docs/log.swagger.js

/**
 * @swagger
 * tags:
 *   name: Logs
 *   description: Live and historical mock request logs (Requires Authentication)
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/logs/stream:
 *   get:
 *     summary: Establish SSE connection for real-time log streaming
 *     tags: [Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: SSE stream established
 *         content:
 *           text/event-stream:
 *             schema:
 *               type: string
 *               example: "data: {\"type\":\"connected\"}\n\n"
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/logs:
 *   get:
 *     summary: Get paginated history of logs for a project
 *     tags: [Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           description: Search by method or path (e.g., "GET" or "/api/users")
 *     responses:
 *       200:
 *         description: Paginated logs retrieved successfully
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/logs/{logId}:
 *   get:
 *     summary: Get full details of a single log entry
 *     tags: [Logs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: logId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Single log details retrieved successfully
 */