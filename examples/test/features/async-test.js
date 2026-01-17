// IMPORTS
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { fetchFirst, getCarById, getOwnerById, getOwnerByCarId }  = require("../../async");

// TESTS
describe("Async", () => {
  it("test fetchFirst", async () => {
    let element = await fetchFirst("Car", "id", 1);
    assert.equal(element.id, 1);
    element = await fetchFirst("Car", "id", -1);
    assert.equal(element, undefined);
    try {
      await fetchFirst("NEW_TABLE", "id", 1);
      throw "Invalid element";
    } catch(e) {
      assert.ok(e);
    }
  });
  it("test getCarById", async () => {
    let car = await getCarById(1);
    assert.equal(car.id, 1);
    car = await getCarById(-1);
    assert.equal(car, undefined);
  });
  it("test getOwnerById", async () => {
    let owner = await getOwnerById(1);
    assert.equal(owner.id, 1);
    owner = await getOwnerById(-1);
    assert.equal(owner, undefined);
  });
  it("test getOwnerByCarId", async () => {
    let owner = await getOwnerByCarId(1);
    let car = await getCarById(1);
    assert.equal(owner.id, car.ownerId);
    owner = await getOwnerByCarId(-1);
    assert.equal(owner, undefined);
  });
});
