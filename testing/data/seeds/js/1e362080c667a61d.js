const n = 130000;

{
  let x = new Set();
  for (let i = 0; i < n; ++i) x.add(i);
  let a = [...x];
}{
  let x = new Set();
  for (let i = 0; i < n; ++i) x.add(i);
  let a = [...x.values()];
}{
  let x = new Set();
  for (let i = 0; i < n; ++i) x.add(i);
  let a = [...x.keys()];
}
