assertThrows(() => createExternalizableTwoByteString('foobarconstest' + 42));

let str = createExternalizableTwoByteString(
    createExternalizableTwoByteString('foobarconstest') + 42);
assertFalse(isOneByteString(str));
