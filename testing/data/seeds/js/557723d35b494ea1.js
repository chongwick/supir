arr = [];
arr.push(undefined, /0/);

assertEquals(undefined, arr[0]);
assertEquals(/0/, arr[1]);
