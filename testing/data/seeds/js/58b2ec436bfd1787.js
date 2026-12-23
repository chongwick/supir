L: with ({x:12}) {
  assertEquals(12, x);
  break L;
  assertTrue(false);
}

do {
  with ({x:15}) {
    assertEquals(15, x);
    continue;
    assertTrue(false);
  }
} while (false);

var caught = false;
try {
  with ({x:18}) { throw 25; assertTrue(false); }
} catch (e) {
  caught = true;
  assertEquals(25, e);
  with ({y:19}) {
    assertEquals(19, y);
    try {
      // NOTE: This checks that the object containing x has been
      // removed from the context chain.
      x;
      assertTrue(false);  // should not reach here
    } catch (e2) {
      assertTrue(e2 instanceof ReferenceError);
    }
  }
}
assertTrue(caught);


// We want to test the context chain shape.  In each of the tests cases
// below, the outer with is to force a runtime lookup of the identifier 'x'
// to actually verify that the inner context has been discarded.  A static
// lookup of 'x' might accidentally succeed.
with ({x: 'outer'}) {
  label: {
    with ({x: 'inner'}) {
      break label;
    }
  }
  assertEquals('outer', x);
}


with ({x: 'outer'}) {
  label: {
    with ({x: 'middle'}) {
      with ({x: 'inner'}) {
        break label;
      }
    }
  }
  assertEquals('outer', x);
}


with ({x: 'outer'}) {
  for (var i = 0; i < 10; ++i) {
    with ({x: 'inner' + i}) {
      continue;
    }
  }
  assertEquals('outer', x);
}


with ({x: 'outer'}) {
  label: for (var i = 0; i < 10; ++i) {
    with ({x: 'middle' + i}) {
      for (var j = 0; j < 10; ++j) {
        with ({x: 'inner' + j}) {
          continue label;
        }
      }
    }
  }
  assertEquals('outer', x);
}


with ({x: 'outer'}) {
  try {
    with ({x: 'inner'}) {
      throw 0;
    }
  } catch (e) {
    assertEquals('outer', x);
  }
}


with ({x: 'outer'}) {
  try {
    with ({x: 'middle'}) {
      with ({x: 'inner'}) {
        throw 0;
      }
    }
  } catch (e) {
    assertEquals('outer', x);
  }
}


try {
  with ({x: 'outer'}) {
    try {
      with ({x: 'inner'}) {
        throw 0;
      }
    } finally {
      assertEquals('outer', x);
    }
  }
} catch (e) {
  if (e instanceof MjsUnitAssertionError) throw e;
}


try {
  with ({x: 'outer'}) {
    try {
      with ({x: 'middle'}) {
        with ({x: 'inner'}) {
          throw 0;
        }
      }
    } finally {
      assertEquals('outer', x);
    }
  }
} catch (e) {
  if (e instanceof MjsUnitAssertionError) throw e;
}


// Verify that the context is correctly set in the stack frame after exiting
// from with.
function f() {}

with ({x: 'outer'}) {
  label: {
    with ({x: 'inner'}) {
      break label;
    }
  }
  f();  // The context could be restored from the stack after the call.
  assertEquals('outer', x);
}


with ({x: 'outer'}) {
  for (var i = 0; i < 10; ++i) {
    with ({x: 'inner' + i}) {
      continue;
    }
  }
  f();
  assertEquals('outer', x);
}


with ({x: 'outer'}) {
  try {
    with ({x: 'inner'}) {
      throw 0;
    }
  } catch (e) {
    f();
    assertEquals('outer', x);
  }
}


try {
  with ({x: 'outer'}) {
    try {
      with ({x: 'inner'}) {
        throw 0;
      }
    } finally {
      f();
      assertEquals('outer', x);
    }
  }
} catch (e) {
  if (e instanceof MjsUnitAssertionError) throw e;
}
