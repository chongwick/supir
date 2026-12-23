const LENGTH = 100 * 1000;
const data = new Array();

for (var i = 0; i < LENGTH; ++i) {
  data.push('do ');
}

const largeText = createExternalizableString(data.join());
externalizeString(largeText);
gc();
