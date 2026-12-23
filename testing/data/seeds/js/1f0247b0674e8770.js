function* mygen() {
  let items = [1, 2,,];
  for (let item of items) {
    yield 0;
  }
}

let getterCalled = false;
function mygetter() {
  getterCalled = true;
}

Object.defineProperty(Array.prototype, "2", {
  get: mygetter,
});

let g = mygen();
g.next();
g.next();
g.next();

assertTrue(getterCalled);
