var ary=[0];
for(var i=1; i<10000; i++)
  ary=[ary, i];

assertThrows(() => ary.toString(),
             RangeError, 'Maximum call stack size exceeded');
