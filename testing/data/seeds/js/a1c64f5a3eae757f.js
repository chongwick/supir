const firstSet = new Set();
firstSet.add(42);

const otherSet = new Set();

const resultSet = new Set();
resultSet.add(42);

const resultArray = Array.from(resultSet);
const differenceArray = Array.from(firstSet.difference(otherSet));

assertEquals(resultArray, differenceArray);
