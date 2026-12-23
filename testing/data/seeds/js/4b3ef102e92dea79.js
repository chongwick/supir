const n = 130000;

{
  let x = new Array(n);
  for (let i = 0; i < n; ++i) x[i] = i;
  let a = [...String(x)];
}
