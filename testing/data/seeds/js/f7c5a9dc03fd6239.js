var x = {};

// Add property a with getter/setter.
x.__defineGetter__("a", function() {
  try {
    y.x = 40;
  } catch (e) {
    assertEquals(3, e.stack.split('\n').length);
  }
  return 40;
});

x.__defineSetter__("a", function(val) {
  try {
    y.x = 40;
  } catch(e) {
    assertEquals(3, e.stack.split('\n').length);
  }
});

// Add property b with getter/setter.
function getB() {
  try {
    y.x = 30;
  } catch (e) {
    assertEquals(3, e.stack.split('\n').length);
  }
  return 30;
}

function setB(val) {
  try {
    y.x = 30;
  } catch(e) {
    assertEquals(3, e.stack.split('\n').length);
  }
}

x.__defineGetter__("b", getB);
x.__defineSetter__("b", setB);

// Add property c with getter/setter.
var descriptor  = {
  get: function() {
    try {
      y.x = 40;
    } catch (e) {
      assertEquals(3, e.stack.split('\n').length);
    }
    return 40;
  },
  set: function(val) {
    try {
      y.x = 40;
    } catch(e) {
      assertEquals(3, e.stack.split('\n').length);
    }
  }
}

Object.defineProperty(x, 'c', descriptor)

// Check that the stack for an exception in a getter and setter produce the
// expected stack height.
x.a;
x.b;
x.c;
x.a = 1;
x.b = 1;
x.c = 1;

// Do the same with the getters/setters on the a prototype object.
xx = {}
xx.__proto__ = x

xx.a;
xx.b;
xx.c;
xx.a = 1;
xx.b = 1;
xx.c = 1;
