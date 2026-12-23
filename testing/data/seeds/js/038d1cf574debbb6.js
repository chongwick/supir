var a = new Uint8Array(__native_MaxSmi() >> 1);
a.x = 1;
assertThrows(()=>Object.entries(a), RangeError);
