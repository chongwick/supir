function testScopeResolutionInPatternDefault() {
  let [c = class A { field = x; }, x] = [undefined, 42];
  assertEquals(42, new c().field);
}
testScopeResolutionInPatternDefault();
