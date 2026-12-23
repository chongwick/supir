"use strict";

// After captureStackTrace.

var a = {};
Error.captureStackTrace(a, Error);
a.stack = 1;  // Should not throw, stack should be writable.

// After the standard Error constructor.

var b = new Error();
b.stack = 1;  // Should not throw, stack should be writable.
b.stack = 1;  // Still writable.

// After read access to stack.

var c = new Error();
var old_stack = c.stack;
c.stack = 1;  // Should not throw, stack should be writable.
c.stack = 1;  // Still writable.
