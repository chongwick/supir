function f() {
  for (f(x) in []) { f(new f()) }
}

f();
