// IMPORTS
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { fetchFirst, getCarById, getOwnerById, getOwnerByCarId }  = require("../../promise");

// TESTS
describe("Promise", () => {
  it("test fetchFirst", async () => {
    await fetchFirst("Car", "id", 1).then(function(x) {
      assert.equal(x.id, 1);
    });
    await fetchFirst("Car", "id", -1).then(function(x) {
      assert.equal(x, undefined);
    });
    try {
      await fetchFirst("NEW_TABLE", "id", 1);
      throw "Invalid element";
    } catch(e) {
      assert.ok(e);
    }
  });
  it("test getCarById", async () => {
    await getCarById(1).then(function(x) {
      assert.equal(x.id, 1);
    });
    await getCarById(-1).then(function(x) {
      assert.equal(x, undefined);
    });
  });
  it("test getOwnerById", async () => {
    await getOwnerById(1).then(function(x) {
      assert.equal(x.id, 1);
    });
    await getOwnerById(-1).then(function(x) {
      assert.equal(x, undefined);
    });
  });
  it("test getOwnerByCarId", async () => {
    await getOwnerByCarId(1).then(function(owner) {
      return getCarById(1).then(function(car) {
        assert.equal(owner.id, car.ownerId);
      });
    });
    await getOwnerByCarId(-1).then(function(x) {
      assert.equal(x, undefined);
    });
  });
});
