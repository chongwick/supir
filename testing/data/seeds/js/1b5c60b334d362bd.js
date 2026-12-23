let stack = new DisposableStack();
stack.dispose();
assertThrows(() => {stack.use(undefined)}, ReferenceError);
