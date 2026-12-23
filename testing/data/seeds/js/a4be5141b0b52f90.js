const scale = 1;

// A live heap keeps each collection in concurrent marking for longer.
let ballast = [];
for (let i = 0; i < 1e4 * scale; ++i)
    ballast.push({ i });

// Each batch's targets are allocated together, so their Weak<>s fill WeakBlocks no other handle shares.
const batchSize = 1000;
for (let round = 0; round < 5 * scale; ++round) {
    let holders = [];
    for (let i = 0; i < batchSize; ++i)
        holders.push(createWeakHolder({ i }));
    for (let i = 0; i < batchSize; ++i)
        setWeakHolderValue(holders[i], i);
}
