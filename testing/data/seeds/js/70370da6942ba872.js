var test = new Promise(function(){});
test.constructor = function(){};
Promise.resolve(test).catch(e => __native_AbortJS(e + " FAILED!"));
