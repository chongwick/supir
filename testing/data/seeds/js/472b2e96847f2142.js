let count = 0;
class MyPromise extends Promise {
  static get resolve() {
    count++;
    return super.resolve;
  }
}

MyPromise.allSettled([1, 2, 3, 4, 5]);
assertEquals(1, count);
__native_PerformMicrotaskCheckpoint();
assertEquals(1, count);

count = 0;
MyPromise.allSettled([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.reject(3)
]);
assertEquals(1, count);
__native_PerformMicrotaskCheckpoint();
assertEquals(1, count);
