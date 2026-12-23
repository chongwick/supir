obj = {}

// Define getter which currently moves object into slow mode.
obj.__defineGetter__('foobar', function() { return 42; })

// Starts initialization block mode.  And turns object into slow mode.
obj.a = 1
obj.b = 2;
obj.c = 3;
// Now object is turned into fast mode, but it has getter defined above...

// Now assert is triggered.
obj.__defineGetter__('foobar', function() { return 42; })
