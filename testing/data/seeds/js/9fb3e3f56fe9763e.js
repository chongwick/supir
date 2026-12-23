function test() {
  const re = /./y;
  re.lastIndex = 3;
  const str = 'fg';
  return re[Symbol.replace](str, '$');
}

__native_SetForceSlowPath(false);
const fast = test();
__native_SetForceSlowPath(true);
const slow = test();
__native_SetForceSlowPath(false);

assertEquals(slow, fast);
