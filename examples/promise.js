// IMPORTS
const Db = require('./db/db.js');

// LIB
const fetchFirst = function(name, columnName, columnValue) {
  return Db.fetch(name).then(function(data) {
    return data.filter(function(x) {
      return x[columnName] == columnValue;
    })[0];
  });
};

const getCarById = function(id) {
  return fetchFirst("Car", "id", id);
};

const getOwnerById = function(id) {
  return fetchFirst("Owner", "id", id);
};

const getOwnerByCarId = function(cardId) {
  return getCarById(cardId).then(function(car) {
    return car && getOwnerById(car.ownerId);
  });
};

// EXPORT
module.exports = { fetchFirst, getCarById, getOwnerById, getOwnerByCarId };
