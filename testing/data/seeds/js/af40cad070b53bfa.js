"use strict";
function strict_delete_this() {
  // "delete this" is allowed in strict mode.
  delete this;
}
strict_delete_this();
