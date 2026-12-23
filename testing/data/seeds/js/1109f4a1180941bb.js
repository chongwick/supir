function callCatch(promise, onRejected)
{
    return promise.catch(onRejected);
}
noInline(callCatch);

var fake = Object.create(Promise.prototype);
fake.then = function(onFulfilled, onRejected) { return "ok"; };

for (var i = 0; i < 1e5; ++i) {
    var result = callCatch(fake, function() {});
    if (result !== "ok")
        throw new Error("bad result at " + i + ": " + result);
}

if (numberOfDFGCompiles(callCatch) > 2)
    throw new Error("too many recompiles: " + numberOfDFGCompiles(callCatch));
