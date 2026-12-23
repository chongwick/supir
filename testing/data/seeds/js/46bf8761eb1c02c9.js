Error.captureStackTrace(this);
Error.prepareStackTrace = function (errorObject) {
  return errorObject;
};

assertTrue(__native_HaveSameMap(this, stack));
assertEquals('[object global]', stack.toString());
