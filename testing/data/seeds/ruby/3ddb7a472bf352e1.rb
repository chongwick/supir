    c = Complex(1,2)
    c2 = Complex(2,3)

    r = c ** c2
    assert_in_delta(-0.015, r.real, 0.001)
    assert_in_delta(-0.179, r.imag, 0.001)

    assert_equal(Complex(-3,4), c ** 2)
    assert_equal(Complex(Rational(-3,25),Rational(-4,25)), c ** -2)

    r = c ** 2.0
    assert_in_delta(-3.0, r.real, 0.001)
    assert_in_delta(4.0, r.imag, 0.001)

    r = c ** -2.0
    assert_in_delta(-0.12, r.real, 0.001)
    assert_in_delta(-0.16, r.imag, 0.001)

    assert_equal(Complex(-3,4), c ** Rational(2))
    assert_equal(Complex(Rational(-3,25),Rational(-4,25)),
      c ** Rational(-2)) # why failed?

    r = c ** Rational(2,3)
    assert_in_delta(1.264, r.real, 0.001)
    assert_in_delta(1.150, r.imag, 0.001)

    r = c ** Rational(-2,3)
    assert_in_delta(0.432, r.real, 0.001)
    assert_in_delta(-0.393, r.imag, 0.001)
