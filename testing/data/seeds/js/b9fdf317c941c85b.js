var count = 0;
for (var p in null) { count++; }
for (var p in void 0) { count++; }
assertEquals(0, count);
