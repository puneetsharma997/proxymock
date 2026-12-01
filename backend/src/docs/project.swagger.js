// src/docs/project.swagger.js

/**
 * @swagger
 * tags:
 *   name: Projects
 *   description: Project management endpoints (Requires Authentication)
 */

/**
 * @swagger
 * /api/v1/projects:
 *   post:
 *     summary: Create a new project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "My First API"
 *               description:
 *                 type: string
 *                 example: "Testing project creation"
 *     responses:
 *       201:
 *         description: Project created successfully
 *       400:
 *         description: Validation failed or project name already exists
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/projects:
 *   get:
 *     summary: Get all projects for the logged-in user
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by project name or description
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           default: "-createdAt"
 *         description: Sort field (e.g., -createdAt, name)
 *     responses:
 *       200:
 *         description: List of projects retrieved successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}/cors:
 *   put:
 *     summary: Update CORS origins for a specific project
 *     tags: [Projects]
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
 *               - corsOrigins
 *             properties:
 *               corsOrigins:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["https://myfrontend.com", "localhost", "*"]
 *     responses:
 *       200:
 *         description: CORS origins updated successfully
 *       400:
 *         description: Validation failed (invalid URLs or empty array)
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found or access denied
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}:
 *   get:
 *     summary: Get single project details by projectId
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID
 *     responses:
 *       200:
 *         description: Project details retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}:
 *   put:
 *     summary: Update project name or description
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Project Name"
 *               description:
 *                 type: string
 *                 example: "Updated description here"
 *     responses:
 *       200:
 *         description: Project updated successfully
 *       400:
 *         description: Validation failed or no fields provided
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found or access denied
 */

/**
 * @swagger
 * /api/v1/projects/{projectId}:
 *   delete:
 *     summary: Delete a specific project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique project ID
 *     responses:
 *       200:
 *         description: Project deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found or access denied
 */