// IMPORTS
const Db = require('./db/db.js');

// LIB
const fetchFirst = async function(name, columnName, columnValue) {
  const data = await Db.fetch(name);
  return data.filter(function(x) {
    return x[columnName] == columnValue;
  })[0];
};

const getCarById = async function(id) {
  return await fetchFirst("Car", "id", id);
};

const getOwnerById = async function(id) {
  return await fetchFirst("Owner", "id", id);
};

const getOwnerByCarId = async function(cardId) {
  const car = await getCarById(cardId);
  return car && await getOwnerById(car.ownerId);
};

// EXPORT
module.exports = { fetchFirst, getCarById, getOwnerById, getOwnerByCarId };
