    assert_equal(Rational(3), Complex(3).to_r)
    assert_equal(Rational(3), Rational(Complex(3)))
    assert_raise(RangeError){Complex(3,2).to_r}
    assert_raise(RangeError){Rational(Complex(3,2))}
