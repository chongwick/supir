    assert_equal([1,2], Complex.polar(1,2).polar)
    assert_equal(Complex.polar(1.0, Math::PI * 2 / 3), Complex.polar(1, Math::PI * 2 / 3))

    one = 1+0i
    c = Complex.polar(0, one)
    assert_equal(0, c)
    assert_predicate(c.real, :real?)
    c = Complex.polar(one, 0)
    assert_equal(1, c)
    assert_predicate(c.real, :real?)
    c = Complex.polar(one)
    assert_equal(1, c)
    assert_predicate(c.real, :real?)
