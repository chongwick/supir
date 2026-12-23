function abc() {
  return 'abc';
}

let str = abc() + 'defghijklmnopqrstuvwxyz😀';
let slice1 = str.substring(0, 26);
__native_InternalizeString(slice1);
let str2 = __native_FlattenString(abc() + 'defghijklmnopqrstuvwxyz');
let slice2 = str2.substring(0,20);
__native_InternalizeString(str2);
assertEquals('ABCDEFGHIJKLMNOPQRST', slice2.toUpperCase());
