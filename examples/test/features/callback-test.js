// IMPORTS
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const { fetchFirst, getCarById, getOwnerById, getOwnerByCarId }  = require("../../callback");

// TESTS
describe("Callback", () => {
  it("test fetchFirst", async () => {
    await new Promise(function(resolve, reject) {
      fetchFirst("Car", "id", 1, function(x) {
        assert.equal(x.id, 1);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
    await new Promise(function(resolve, reject) {
      fetchFirst("NEW_TABLE", "id", 1, function(x) {
        reject("Invalid element");
      }, function(e) {
        assert.ok(e);
        resolve();
      });
    });
  });
  it("test getCarById", async () => {
    await new Promise(function(resolve, reject) {
      getCarById(1, function(x) {
        assert.equal(x.id, 1);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
    await new Promise(function(resolve, reject) {
      getCarById(-1, function(x) {
        assert.equal(x, undefined);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
  });
  it("test getOwnerById", async () => {
    await new Promise(function(resolve, reject) {
      getOwnerById(1, function(x) {
        assert.equal(x.id, 1);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
    await new Promise(function(resolve, reject) {
      getOwnerById(-1, function(x) {
        assert.equal(x, undefined);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
  });
  it("test getOwnerByCarId", async () => {
    let car = await new Promise(function(resolve) {
      getCarById(1, function(x) { resolve(x) });
    });
    await new Promise(function(resolve, reject) {
      getOwnerByCarId(1, function(x) {
        assert.equal(x.id, car.ownerId);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
    await new Promise(function(resolve, reject) {
      getOwnerByCarId(-1, function(x) {
        assert.equal(x, undefined);
        resolve();
      }, function(e) {
        reject(e);
      });
    });
  });
});
