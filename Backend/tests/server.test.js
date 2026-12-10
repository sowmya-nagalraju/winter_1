
require('dotenv').config();

// Use a test-only secret when JWT_SECRET is not available in CI
process.env.JWT_SECRET =
    process.env.JWT_SECRET || 'test-only-jwt-secret';

jest.mock('../models/Task', () => ({
    find: jest.fn().mockResolvedValue([])
}));

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../server');

describe("JWT authentication", () => {

    test("should reject request without token", async () => {
        const res = await request(app).get('/tasks/getTask');

        expect(res.statusCode).toBe(401);
    });

    test("should allow request with valid token", async () => {
        const validToken = jwt.sign(
            { id: "507f1f77bcf86cd799439011" },
            process.env.JWT_SECRET
        );

        const res = await request(app)
            .get('/tasks/getTask')
            .set("Authorization", `Bearer ${validToken}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.data)).toBe(true);
    });

});
