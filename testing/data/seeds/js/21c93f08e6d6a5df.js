function inner(iterator) {
    for (const item of iterator) { }
}

function driver() {
    const values = [268435456, 4294967295, 268435456, 268435456, 268435456];
    const iterator = values.entries();
    for (let i = 0; i < 100; ++i)
        inner(iterator);
}

for (let i = 0; i < testLoopCount; ++i)
    driver();
