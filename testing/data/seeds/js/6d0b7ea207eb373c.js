function g() {
  function h() {
    function k() { return 0; };
    return k;
  }
  return h();
}

g();
