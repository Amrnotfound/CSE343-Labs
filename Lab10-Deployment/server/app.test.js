const request = require("supertest");
const app = require("./app");

test("GET /api/health returns ok", async () => {
  const expectedStatus = 200; // Task 6: change 200 to 500 to break the test on purpose
  const response = await request(app).get("/api/health");
  expect(response.statusCode).toBe(expectedStatus);
  expect(response.body).toEqual({ status: "ok" });
});
