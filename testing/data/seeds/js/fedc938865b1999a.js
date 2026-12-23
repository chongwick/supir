function inobjectDouble() {
  "use strict";
  this.x = -3.9;
}
const instance = new inobjectDouble();
const clone = { ...instance, };
