let iter = Iterator.from({
  next() {
    return { value: 42, done: false };
  }
});
function f() {}
Object.defineProperty(iter, 100, { set: f });
Object.defineProperty(iter, 100, { set: f });
