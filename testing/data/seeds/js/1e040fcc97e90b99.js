const resolvedPromise = Promise.resolve();

function spread() {
  const result = { ...resolvedPromise };
  __native_HeapObjectVerify(result);
  return result;
}

resolvedPromise[undefined] =  {a:1};
__native_HeapObjectVerify(resolvedPromise);

spread();

resolvedPromise[undefined] = undefined;
__native_HeapObjectVerify(resolvedPromise);

spread();
__native_HeapObjectVerify(resolvedPromise);
