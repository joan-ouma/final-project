const request = require("supertest");

jest.mock("../src/models/ProfileSnapshot", () => ({
  create: jest.fn().mockResolvedValue({})
}));

const app = require("../src/app");

describe("POST /api/recommendations", () => {
  it("returns tailored recommendations for a valid profile", async () => {
    const response = await request(app)
      .post("/api/recommendations")
      .send({
        householdSize: 2,
        budgetPerDay: 15,
        cuisineBias: ["Mediterranean"],
        allergies: ["gluten"],
        healthGoals: ["heart-health"],
        pantryHighlights: ["lentils"],
        preferredMealCount: 3
      })
      .expect(200);

    expect(response.body.recommendations).toHaveLength(3);
    expect(response.body.insights.length).toBeGreaterThan(0);
    expect(response.body.cadence[0]).toHaveProperty("anchor");
  });

  it("rejects invalid payloads", async () => {
    const response = await request(app)
      .post("/api/recommendations")
      .send({
        householdSize: 0,
        budgetPerDay: 1
      })
      .expect(422);

    expect(response.body.details).toBeDefined();
  });
});
