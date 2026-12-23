const Subclass = class extends Function {}

const sub = new Subclass();
assert(sub instanceof Subclass);
assert(sub instanceof Function);
