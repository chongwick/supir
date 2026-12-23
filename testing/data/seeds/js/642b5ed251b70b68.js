const value = "some value";
const map = new WeakMap();
const key = () => {};
map.set(key, value);
gc({
  type: 'major-snapshot',
});
