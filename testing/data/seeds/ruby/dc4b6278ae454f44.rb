    assert_equal(Complex(1), 1 ** Complex(1))
    assert_equal('-1.0-0.0i', Complex(-1.0, -0.0).to_s)
    assert_in_delta(Math::PI, Complex(-0.0).arg, 0.001)
    assert_equal(Complex(2e3, 2e4), '2e3+2e4i'.to_c)
    assert_raise(ArgumentError){ Complex('--8i')}
