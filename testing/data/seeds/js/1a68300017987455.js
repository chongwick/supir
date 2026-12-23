const Subclass = class extends EvalError {}

const sub = new Subclass();
assert(sub instanceof Subclass);
assert(sub instanceof EvalError);
