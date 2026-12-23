const v5 = `
  (function () {
    foo();
  })();
  {
    function foo(a11) {
        return i7;
    }
  }
`;
assertThrows(()=>(0,eval)(v5));
