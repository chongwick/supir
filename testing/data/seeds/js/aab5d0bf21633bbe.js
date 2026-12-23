try {
  fail;
} catch (e) {
  with({}) {  // With scope inside catch scope.
    // Dynamic declaration forces runtime lookup to observe the context chain.
    eval('const x = 7');
  }
}
