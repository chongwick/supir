(function() {
  'use strict';

  verifyProperty(arguments, Symbol.iterator, {
    value: [][Symbol.iterator],
    writable: true,
    enumerable: false,
    configurable: true,
  });
}());
