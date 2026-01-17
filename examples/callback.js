// IMPORTS
const Db = require('./db/db.js');

// LIB
const fetchFirst = function(name, columnName, columnValue, onSuccess, onFailure) {
  try {
    const onSuccessFetch = function(data) {
      try {
        const value = data.filter(function(x) {
          return x[columnName] == columnValue;
        })[0];
        onSuccess(value);
      } catch(e) {
        onFailure(e);
      }
    };
    const onFailureFetch = function(e) {
      throw e;
    };
    Db.fetch(name, onSuccessFetch, onFailureFetch);
  } catch (e) {
    onFailure(e);
  }
};

const getCarById = function(id, onSuccess, onFailure) {
  fetchFirst("Car", "id", id, onSuccess, onFailure);
};

const getOwnerById = function(id, onSuccess, onFailure) {
  fetchFirst("Owner", "id", id, onSuccess, onFailure);
};

const getOwnerByCarId = function(cardId, onSuccess, onFailure) {
  const onSuccessCar = function(car) {
    car ?
      getOwnerById(car.ownerId, onSuccess, onFailure) :
      onSuccess(undefined);
  }
  getCarById(cardId, onSuccessCar, onFailure);
};

// EXPORT
module.exports = { fetchFirst, getCarById, getOwnerById, getOwnerByCarId };
