const segment = (new Intl.Segmenter).segment();

Sandbox.corruptObjectField(segment, "icu_iterator_with_text", 0x1);

gc();
new Uint8Array(segment);
