let o = {};
const key = "12345";
externalizeString(key);
let handler = {
  has(target, key) {
    return Reflect.has(target, key);
  }
}
let p = new Proxy(o, handler);
assertFalse(Reflect.has(p, key));
