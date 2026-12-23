failWithMessage = (msg) => __native_AbortJS(msg);

function newPromise() {
  var outerResolve;
  var outerReject;
  let promise = new Promise((resolve, reject) => {
    outerResolve = resolve;
    outerReject = reject;
  });
  Promise.resolve(promise);
  return {
    resolve: outerResolve,
    reject: outerReject,
    then: (f, g) => promise.then(f, g)
  };
}

(function ResolveOK() {
  let promise = newPromise();
  promise.then(msg => {print("resolved: " + msg); assertEquals("ok", msg); },
               ex => {print("rejected: " + ex); __native_AbortJS("" + ex); });

  promise.resolve("ok");
  promise.reject(11); // ignored
})();

(function RejectOK() {
  let promise = newPromise();
  promise.then(msg => {print("resolved: " + msg); __native_AbortJS("fail"); },
               ex => {print("rejected: " + ex); assertEquals(42, ex); });

  promise.reject(42);
  promise.resolve("fail"); // ignored
})();
