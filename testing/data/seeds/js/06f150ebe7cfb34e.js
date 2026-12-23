function f0() {
  function f5() {
      function f7() {
          const o12 = {
          };
          o12.g = o12;
          const v13 = o12.g;
          return v13 + v13;
      }
      f7();
      return arguments;
  }
  f5();
}

for (let j = 0; j < 50; j++) {
  f0();
}
