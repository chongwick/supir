class DeoptAndThrowIterator {
  constructor(i, end) {
    this.i = i;
    this.end = end;
  }

  [Symbol.iterator]() {
    return this;
  }

  next() {
    if (this.i >= this.end) {
      __native_DeoptimizeFunction(looper);
      throw new Error();
    }
    return {value: this.i++, done: false};
  }
}

// A for-of where the called next method throws _and_ deopts the caller should
// still work.
function looper(it) {
  for (let obj of it) {
  }
}

__native_PrepareFunctionForOptimization(looper);
try { looper(new DeoptAndThrowIterator(0, 5)); } catch {}
try { looper(new DeoptAndThrowIterator(0, 5)); } catch {}
__native_OptimizeMaglevOnNextCall(looper);
try { looper(new DeoptAndThrowIterator(0, 5)); } catch {}
