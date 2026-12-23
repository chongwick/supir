for (var global = 0; global <= 256; global++) { }

function f() {
  global = "luft";
  global += ++global;
}

f();
