function foo() {
    for (let i = 0; i < 50; i++) {
      if (i == 35) {
        i *= 35;
      }
    }
}
[ 0.0, 936.657341697756, 4.0].forEach(foo);
