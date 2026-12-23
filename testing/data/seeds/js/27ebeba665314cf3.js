function CheckExternal() {
  let o = {};
  const key = "25964";
  externalizeString(key);
  o[key] = 'foo';
  assertTrue(Reflect.has(o, key));
}

CheckExternal();

function CheckInternalizedExternal() {
  let o = {};
  const key = createExternalizableString("259" + "63");
  const shared_key = __native_ShareObject(key);
  externalizeString(shared_key);
  __native_InternalizeString("25963");
  __native_InternalizeString(shared_key);
  o[shared_key] = 'foo';
  assertTrue(Reflect.has(o, shared_key));
}

CheckInternalizedExternal();
