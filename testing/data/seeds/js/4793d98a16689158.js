let a = 0;
a = 0x4fff0000;

function foo(o) {
  // Forces the load to be through the runtime C++ code.
  with (o) {
    return a != null;
  }
}
foo({});
