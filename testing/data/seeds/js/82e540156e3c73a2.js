const Subclass = class extends Number {}

const sub = new Subclass();
assert(sub instanceof Subclass);
assert(sub instanceof Number);
