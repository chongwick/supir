class ParentData {}
ParentData.prototype.data = 42;

class ChildData extends ParentData {
  m() {
    return super.data;
  }
}

assertEquals(42, ChildData.prototype.m.call(undefined));
