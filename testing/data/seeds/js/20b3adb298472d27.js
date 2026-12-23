const n = 130000;

{
  let x = new Map();
  for (let i = 0; i < n; ++i) x.set(i, String(i));
  let a = [...x.values()];
}{
  let x = new Map();
  for (let i = 0; i < n; ++i) x.set(i, String(i));
  let a = [...x.keys()];
}
