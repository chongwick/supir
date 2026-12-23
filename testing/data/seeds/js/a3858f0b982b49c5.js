cputracemark(100);
cputracemark(100, 'a');

assertThrows(() => cputracemark(-1));
assertThrows(() => cputracemark(null));
assertThrows(() => cputracemark(""));
