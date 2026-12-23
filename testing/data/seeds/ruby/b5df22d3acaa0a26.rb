    assert_equal(Rational(3), Complex(3, 0.0).to_r)
    assert_raise(RangeError){Complex(3, 1.0).to_r}
