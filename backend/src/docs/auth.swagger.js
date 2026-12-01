// src/docs/auth.swagger.js

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: User authentication and registration endpoints
 */

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Puneet Test"
 *               email:
 *                 type: string
 *                 example: "puneet@test.com"
 *               password:
 *                 type: string
 *                 example: "securepass123"
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: User already exists or validation failed
 */

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login an existing user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: "puneet@test.com"
 *               password:
 *                 type: string
 *                 example: "securepass123"
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid email or password
 */

/**
 * @swagger
 * /api/v1/auth/google:
 *   post:
 *     summary: Authenticate or register using Google OAuth 2.0
 *     tags: [Auth]
 *     description: Verifies the Google ID token sent from the frontend, creates a new user if they don't exist, and returns a JWT.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               credential:
 *                 type: string
 *                 description: The ID token received from Google after successful login on the frontend.
 *                 example: "eyJhbGciOiJSUzI1NiIs..."
 *     responses:
 *       200:
 *         description: Successfully authenticated via Google
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 token:
 *                   type: string
 *                   description: JWT token for subsequent authenticated requests
 *                   example: "eyJhbGciOiJIUzI1NiIs..."
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                     provider:
 *                       type: string
 *                       example: "google"
 *       400:
 *         description: Validation failed or missing credential
 *       401:
 *         description: Invalid or expired Google token
 */