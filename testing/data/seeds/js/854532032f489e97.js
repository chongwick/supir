Object.defineProperty(Promise.prototype, 'constructor', {
  get() { throw 42; }
});

// AsyncGeneratorAwait
{
  async function *f() {
    try {
      await new Promise(() => {});
    } catch (e) {
    }
  }

  f().next();
}

// AsyncGeneratorYield
{
  async function *f() {
    try {
      yield new Promise(() => {});
    } catch (e) {
    }
  }

  f().next();
}

// AsyncGeneratorReturn isn't affected because it's not possible, in script, to
// catch an error thrown by a return resumption. It'll be caught by the
// synthetic try-catch around the whole body of the async generator, which will
// correctly reset the is_awaiting bit.
