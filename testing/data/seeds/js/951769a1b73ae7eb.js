const base = 'aaaaaaaabbbbbbbbbbbbbb';
const ext = createExternalizableTwoByteString(base);
const slice = /b+/.exec(ext)[0];
const o = {[ext]: 1};
assertEquals('\\x62bbbbbbbbbbbbb', RegExp.escape(slice));
