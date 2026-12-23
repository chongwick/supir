function sortIt(a, cmp) { return a.sort(cmp); }
noInline(sortIt);

let cmp = (x, y) => x.idx - y.idx;
let template = [];
for (let i = 0; i < 8; i++) template.push({ idx: i });

for (let i = 0; i < testLoopCount; i++)
    sortIt(template.slice(), cmp);
