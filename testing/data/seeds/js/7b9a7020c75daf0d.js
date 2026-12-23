function f1() {
  let y = 200;
  try {
    throw {}
  } catch ({x=()=>y, y=300}) {
    return x()
  }
}
assertEquals(300, f1());

function f2() {
  let y = 200;
  try {
    throw {}
  } catch ({x=()=>y}) {
    let y = 300;
    return x()
  }
}
assertEquals(200, f2());
