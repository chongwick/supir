Error.prepareStackTrace = (error, frames) => {
  // JSON.stringify executes the replacer, triggering the relevant
  // code in Invoke().
  JSON.stringify({}, frames[0].getFunction());
};
let v0;
try {
  throw new Error();
} catch (e) {
  e.stack
}
