const objectCount = 150;
const propertiesPerObject = 48;

const objects = [];
for (let objectIndex = 0; objectIndex < objectCount; ++objectIndex) {
    const object = {};
    for (let propertyIndex = 0; propertyIndex < propertiesPerObject; ++propertyIndex)
        object["p" + propertyIndex] = objectIndex * 1000 + propertyIndex;
    objects.push(object);
}

for (let objectIndex = 0; objectIndex < objectCount; ++objectIndex) {
    for (let propertyIndex = 0; propertyIndex < propertiesPerObject; ++propertyIndex) {
        const expected = objectIndex * 1000 + propertyIndex;
        const actual = objects[objectIndex]["p" + propertyIndex];
        if (actual !== expected)
            throw new Error(`object ${objectIndex} property p${propertyIndex}: expected ${expected}, got ${actual}`);
    }
}
