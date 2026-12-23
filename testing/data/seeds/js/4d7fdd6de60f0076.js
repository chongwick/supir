const oldHolder = [];

function makeConsStringsAndReturnFlats(iter) {
  const prefix = 'AAAAAAAAAAAA' + iter;
  const suffix = 'BBBBBBBBBBBB' + iter;
  const flats = [];
  for (let i = 0; i < 16; i++) {
    const c = prefix + i + suffix + i;
    const flat = c.toUpperCase();
    oldHolder.push(c);
    flats.push(flat);
  }
  return flats;
}

function pinFlatsAndScavenge() {
  gc({type: 'minor'});
}

for (let k = 0; k < 20; k++) {
  let flats = makeConsStringsAndReturnFlats(k);
  let [f] = flats;
  pinFlatsAndScavenge();
}
