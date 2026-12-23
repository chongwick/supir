(function TestBase64FromHexWithTwByteStrings() {
    var twoByteString = createExternalizableTwoByteString('666f6f626172');
    var arr = Uint8Array.fromHex(twoByteString);
    assertSame('102,111,111,98,97,114', arr.join(','));

    assertThrows(() => Uint8Array.fromHex('☉‿⊙'), SyntaxError);
  })();
