const MAX_PARAMS = 6500;
const args = new Array(MAX_PARAMS).fill('a').map((v, i) => v + i).join(',');
const gen = eval(`(function* (${args}) { yield 42; })`);

const it = gen();

function triggerNearLimit() {
  try {
    triggerNearLimit();
  } catch (e) {
    it.next();
  }
}

triggerNearLimit();
