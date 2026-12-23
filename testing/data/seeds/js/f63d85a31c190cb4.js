Object.defineProperty(Number.prototype, 'strictGetterThisType', {
  get() {
    'use strict';
    return typeof this;
  },
  configurable: true
});

class ParentNumber extends Number {}
class ChildNumber extends ParentNumber {
  getSuperStrictThisType() {
    return super.strictGetterThisType;
  }
}

// Strict JS getters (like strict getters defined on Number.prototype) receive
// primitive this unboxed without throwing.
assertEquals('number', ChildNumber.prototype.getSuperStrictThisType.call(42));
