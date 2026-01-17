// IMPORTS
const cars = require('./tables/cars.json');
const owners = require('./tables/owners.json');

// CONSTANTS
const Db = { tables: { "Car": cars, "Owner": owners } };

// LIB

// Fetch example that allow manage async with callbacks or promise
const fetch = function(name, onSuccess, onFailure) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      try {
        const data = Db.tables[name];
        onSuccess && onSuccess(data);
        resolve(data);
      } catch (e) {
        onFailure && onFailure(e)
        reject(e);
      }
    }, 10);
  })
};

// EXPORTS
module.exports = { fetch };
