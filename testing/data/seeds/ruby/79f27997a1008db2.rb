    bug22284 = '[Bug #22284]'
    assert_equal(42, proc {|x, *y| x }.curry(1r)[42], bug22284)
    assert_equal(42, lambda {|x, *y| x }.curry(1r)[42], bug22284)

    called = 0
    arity = Object.new
    arity.define_singleton_method(:to_int) { called += 1; 2 }
    assert_equal(3, proc {|x, y| x + y }.curry(arity)[1][2], bug22284)
    assert_equal(1, called, bug22284)
