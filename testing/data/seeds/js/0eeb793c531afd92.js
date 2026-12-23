let arr = [];
class Base {
  x = arr.push();
}

class Child extends Base {
  constructor() {
    arr = () => {
      try { arr(); } catch {  /* max call stack size error */ }
      super();  // arr.push called after super() -> non callable error
    };
    arr();
  }
}

assertThrows(() => new Child(), TypeError, /arr.push is not a function/);
