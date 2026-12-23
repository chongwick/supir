function outer() {
  class C {
    x = () => 1;
  }
  return new C();
}

//# allFunctionsCalledOnLoad
