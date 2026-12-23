let arr = [];
// We need to increase the size of the array until it doesn't fit into new
// space anymore.
for(let i = 0; i < 10000; ++i) {
 arr.push(undefined, 10);
}
