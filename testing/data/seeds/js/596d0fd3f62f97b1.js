for (let i = 0; i < 25; i++) {
  try {
    for (let j = 0; j < 10;
         (() => j++)()) { }
    undefined();
  } catch(e) { }
}
