    c = Complex(1,2)
    c2 = Complex(2,3)

    assert_equal(Complex(-4,7), c * c2)

    assert_equal(Complex(2,4), c * 2)
    assert_equal(Complex(2.0,4.0), c * 2.0)

    assert_equal(Complex(Rational(2,1),Rational(4)), c * Rational(2))
    assert_equal(Complex(Rational(2,3),Rational(4,3)), c * Rational(2,3))

    c = Complex(Float::INFINITY, 0)
    assert_equal(Complex(Float::INFINITY, 0), c * Complex(1, 0))
    assert_equal(Complex(0, Float::INFINITY), c * Complex(0, 1))
    c = Complex(0, Float::INFINITY)
    assert_equal(Complex(0, Float::INFINITY), c * Complex(1, 0))
    assert_equal(Complex(-Float::INFINITY, 0), c * Complex(0, 1))

    assert_equal(Complex(-0.0, -0.0), Complex(-0.0, 0) * Complex(0, 0))
