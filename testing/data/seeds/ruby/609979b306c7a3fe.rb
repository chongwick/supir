    c = Class.new(Numeric)

    num = 0
    c.define_method(:to_s) { num.to_s }
    c.define_method(:==) { num == it }
    c.define_method(:<)  { num <  it }

    o = c.new
    assert_equal(Rational(3), Complex(3, o).to_r)

    num = 1
    assert_raise(RangeError){Complex(3, o).to_r}

    c.define_method(:to_r) { 0r }
    assert_equal(Rational(3), Complex(3, o).to_r)
