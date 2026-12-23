delete Array.prototype[Symbol.iterator];


var f;
f = async function* g([x, y, z]) {
  
};

assert.throws(TypeError, function() {
  f([1, 2, 3]);
});
