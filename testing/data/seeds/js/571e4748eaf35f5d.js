const arr = [1];
const iter = arr[Symbol.iterator]();

iter.next();
iter.next();

for (const _ of iter) {
  throw new Error('Should not reach here!');
}
