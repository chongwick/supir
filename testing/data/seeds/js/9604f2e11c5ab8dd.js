const internalizedString = 'aaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbbbbbbbbbbbbb';
const str = createExternalizableTwoByteString(internalizedString);
const [sub_str] = /b+/.exec(str);
const obj = {};
obj[str] = 'foo';
assertEquals('"bbbbbbbbbbbbbbbbbbbbbbbbbbbbb"', JSON.stringify(sub_str));
