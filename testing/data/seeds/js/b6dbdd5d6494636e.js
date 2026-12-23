let id = Sandbox.getBuiltinNames().indexOf('ArrayMap');
let code = Sandbox.getObjectAt(Sandbox.getBuiltinCode(id));

assertThrows(() => {
  Sandbox.markForCorruptionOnAccess(code, 0);
}, TypeError, 'First argument must not be a read-only object');
