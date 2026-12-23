Error.prepareStackTrace = (e, frames) => {
  assertEquals(undefined, frames[0].getFunction());
  assertEquals(two.name, frames[0].getFunctionName());
  assertEquals(undefined, frames[1].getFunction());
  assertEquals(one.name, frames[1].getFunctionName());
  return frames;
};

async function one(x) {
  return await two(x);
}

async function two(x) {
  "use strict";
  try {
    x = await x;
    throw new Error();
  } catch (e) {
    return e.stack;
  }
}

one(1).catch(e => setTimeout(_ => {throw e}, 0));
