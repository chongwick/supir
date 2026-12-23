Error.prepareStackTrace = (e, s) => s[0].getFunction();

assertPromiseResult(
    WebAssembly.compileStreaming(17), assertUnreachable,
    e => {
      const compileCallback = e.stack;
      assertEquals(undefined, compileCallback);
    });
