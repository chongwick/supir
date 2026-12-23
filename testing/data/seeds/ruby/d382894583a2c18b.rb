    assert_equal(Complex(1), Complex(1,0))
    assert_equal(Complex(-1), Complex(-1,0))

    assert_not_equal(Complex(1), Complex(2,1))
    assert_operator(Complex(2,1), :!=, Complex(1))
    assert_not_equal(nil, Complex(1))
    assert_not_equal('', Complex(1))

    nan = 0.0 / 0
    if nan.nan? && nan != nan
      assert_not_equal(Complex(nan, 0), Complex(nan, 0))
      assert_not_equal(Complex(0, nan), Complex(0, nan))
      assert_not_equal(Complex(nan, nan), Complex(nan, nan))
    end
