let desc = new WebAssembly.MemoryMapDescriptor(1024);
assertThrows(() => desc.unmap());
