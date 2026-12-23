assert.sameValue(
  typeof Math.exp,
  "function",
  'typeof Math.exp === "function"'
);

assert.sameValue(
  typeof parseInt,
  "function",
  'typeof parseInt === "function"'
);

// TODO: should this be expanded to check all built-ins?
//        that might be excessive...
