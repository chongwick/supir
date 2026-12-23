const re = /(?:)/;

function Species() {
  return re;
}

const pseudo_re = {
  flags: 'g',
  lastIndex: 1073741823,
  constructor: { [Symbol.species]: Species },
};

const result = RegExp.prototype[Symbol.matchAll].call(pseudo_re, '').next();
assertEquals({ value: [''], done: false }, result);
assertEquals(1073741824, re.lastIndex);
