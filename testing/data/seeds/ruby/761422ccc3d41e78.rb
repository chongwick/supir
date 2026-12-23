    c = Complex(1,2)
    c2 = Complex(2,3)

    assert_equal(Complex(3,5), c + c2)

    assert_equal(Complex(3,2), c + 2)
    assert_equal(Complex(3.0,2), c + 2.0)

    assert_equal(Complex(Rational(3,1),Rational(2)), c + Rational(2))
    assert_equal(Complex(Rational(5,3),Rational(2)), c + Rational(2,3))
