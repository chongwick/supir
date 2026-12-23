"use strict"

// JS_BUNDLE_SCRIPT
// This script is not strict mode, so this should pass:
function foo() {
  assertNotEquals(this, undefined);
}
foo();
