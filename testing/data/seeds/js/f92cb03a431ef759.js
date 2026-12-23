var log = [];

var replacer = Object.defineProperty([], 0, {
  get() {
    log.push('get 0');
  }
});
var space = Object.defineProperty(new String, 'toString', {
  value() {
    log.push('toString');
    return '';
  }
});

JSON.stringify('', replacer, space);
assertEquals(2, log.length);
assertEquals('get 0', log[0]);
assertEquals('toString', log[1]);
