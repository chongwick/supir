const user = {value:undefined, done:true};

// Array iterator.
const arrayResult = (new Array())[Symbol.iterator]().next();
assertTrue(__native_HaveSameMap(user, arrayResult));

// Map iterator.
const mapResult = (new Map())[Symbol.iterator]().next();
assertTrue(__native_HaveSameMap(user, mapResult));

// Set iterator.
const setResult = (new Set())[Symbol.iterator]().next();
assertTrue(__native_HaveSameMap(user, setResult));

// Generator.
function* generator() {}
const generatorResult = generator().next();
assertTrue(__native_HaveSameMap(user, setResult));
