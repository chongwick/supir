var FACTORY;
FACTORY = Function("this.prop=1;");

FACTORY.prototype.name = "fairy";

var instance;
instance = new FACTORY;

FACTORY.prototype = void 0;

// CHECK#1
try {
  instance instanceof FACTORY;
  throw new Test262Error('#1: O is not an object, throw a TypeError exception');
} catch (e) {
  if (!(e instanceof TypeError)) {
    throw new Test262Error('#1.1: O is not an object, throw a TypeError exception');
  }
}

// CHECK#2
if ((instance.constructor !== FACTORY) || (instance.name !== "fairy")) {
  throw new Test262Error('#2: instance.constructor === FACTORY');
}
