// src/docs/rule.swagger.js

/**
 * @swagger
 * tags:
 *   name: Rules
 *   description: Mock endpoint rules management (Requires Authentication)
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/rules:
 *   post:
 *     summary: Create a new mock rule for a project
 *     tags: [Rules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID (e.g., prj_a1b2c3d4)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - method
 *               - path
 *               - statusCode
 *             properties:
 *               method:
 *                 type: string
 *                 enum: [GET, POST, PUT, PATCH, DELETE]
 *                 example: "GET"
 *               path:
 *                 type: string
 *                 example: "/api/users/:id"
 *               statusCode:
 *                 type: integer
 *                 example: 200
 *               delay:
 *                 type: integer
 *                 example: 150
 *               responseBody:
 *                 type: object
 *                 example: { "message": "User found" }
 *               customHeaders:
 *                 type: object
 *                 example: { "X-Custom": "Mock" }
 *               priority:
 *                 type: integer
 *                 example: 0
 *     responses:
 *       201:
 *         description: Rule created successfully
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized (Missing or invalid token)
 *       404:
 *         description: Project not found or access denied
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/rules:
 *   get:
 *     summary: Get all rules for a specific project
 *     tags: [Rules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by path or method (e.g., "users" or "GET")
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: List of rules retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/rules/{ruleId}:
 *   get:
 *     summary: Get a single rule by its ID
 *     tags: [Rules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: ruleId
 *         required: true
 *         schema:
 *           type: string
 *         description: The MongoDB ObjectId of the rule
 *     responses:
 *       200:
 *         description: Rule details retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Rule or Project not found
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/rules/{ruleId}:
 *   put:
 *     summary: Update an existing mock rule
 *     tags: [Rules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: ruleId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               method:
 *                 type: string
 *                 enum: [GET, POST, PUT, PATCH, DELETE]
 *               path:
 *                 type: string
 *               statusCode:
 *                 type: integer
 *               delay:
 *                 type: integer
 *               responseBody:
 *                 type: object
 *               customHeaders:
 *                 type: object
 *               priority:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Rule updated successfully
 *       400:
 *         description: Validation failed or no fields provided
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Rule or Project not found
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/rules/{ruleId}:
 *   delete:
 *     summary: Delete a mock rule
 *     tags: [Rules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: ruleId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Rule deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Rule or Project not found
 */