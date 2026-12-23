__native_SetDispatchTableGCInterval(1);

function outer() {
  return [
    (a) => a + 1,
    (a) => a + 2,
    (a) => a + 3,
    (a) => a + 4,
  ];
}

outer();
