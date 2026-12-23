    c = Complex(1,2)
    c2 = Complex(2,3)

    assert_equal(Complex(Rational(8,13),Rational(1,13)), c / c2)

    c = Complex(1.0,2.0)
    c2 = Complex(2.0,3.0)

    r = c / c2
    assert_in_delta(0.615, r.real, 0.001)
    assert_in_delta(0.076, r.imag, 0.001)

    c = Complex(1,2)
    c2 = Complex(2,3)

    assert_equal(Complex(Rational(1,2),1), c / 2)
    assert_equal(Complex(0.5,1.0), c / 2.0)

    assert_equal(Complex(Rational(1,2),Rational(1)), c / Rational(2))
    assert_equal(Complex(Rational(3,2),Rational(3)), c / Rational(2,3))

    c = Complex(1)
    [ 1, Rational(1), c ].each do |d|
      r = c / d
      assert_instance_of(Complex, r)
      assert_equal(1, r)
      assert_predicate(r.real, :integer?)
      assert_predicate(r.imag, :integer?)
    end
