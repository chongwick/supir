const ab = new ArrayBuffer(10);
const immutable_ab = ab.transferToImmutable();
const uint8array = new Uint8Array(immutable_ab);

assertThrows(() => uint8array.setFromBase64("Zm9vYmFy"), TypeError);
assertThrows(() => uint8array.setFromHex("666f6f626172"), TypeError);
