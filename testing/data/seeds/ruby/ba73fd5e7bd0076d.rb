    c = Complex(1,2)

    assert_instance_of(String, c.to_s)
    assert_equal('1+2i', c.to_s)

    assert_equal('0+2i', Complex(0,2).to_s)
    assert_equal('0-2i', Complex(0,-2).to_s)
    assert_equal('1+2i', Complex(1,2).to_s)
    assert_equal('-1+2i', Complex(-1,2).to_s)
    assert_equal('-1-2i', Complex(-1,-2).to_s)
    assert_equal('1-2i', Complex(1,-2).to_s)
    assert_equal('-1-2i', Complex(-1,-2).to_s)

    assert_equal('0+2.0i', Complex(0,2.0).to_s)
    assert_equal('0-2.0i', Complex(0,-2.0).to_s)
    assert_equal('1.0+2.0i', Complex(1.0,2.0).to_s)
    assert_equal('-1.0+2.0i', Complex(-1.0,2.0).to_s)
    assert_equal('-1.0-2.0i', Complex(-1.0,-2.0).to_s)
    assert_equal('1.0-2.0i', Complex(1.0,-2.0).to_s)
    assert_equal('-1.0-2.0i', Complex(-1.0,-2.0).to_s)

    assert_equal('0+2/1i', Complex(0,Rational(2)).to_s)
    assert_equal('0-2/1i', Complex(0,Rational(-2)).to_s)
    assert_equal('1+2/1i', Complex(1,Rational(2)).to_s)
    assert_equal('-1+2/1i', Complex(-1,Rational(2)).to_s)
    assert_equal('-1-2/1i', Complex(-1,Rational(-2)).to_s)
    assert_equal('1-2/1i', Complex(1,Rational(-2)).to_s)
    assert_equal('-1-2/1i', Complex(-1,Rational(-2)).to_s)

    assert_equal('0+2/3i', Complex(0,Rational(2,3)).to_s)
    assert_equal('0-2/3i', Complex(0,Rational(-2,3)).to_s)
    assert_equal('1+2/3i', Complex(1,Rational(2,3)).to_s)
    assert_equal('-1+2/3i', Complex(-1,Rational(2,3)).to_s)
    assert_equal('-1-2/3i', Complex(-1,Rational(-2,3)).to_s)
    assert_equal('1-2/3i', Complex(1,Rational(-2,3)).to_s)
    assert_equal('-1-2/3i', Complex(-1,Rational(-2,3)).to_s)

    nan = 0.0 / 0
    inf = 1.0 / 0
    if nan.nan?
      assert_equal('NaN+NaN*i', Complex(nan,nan).to_s)
    end
    if inf.infinite?
      assert_equal('Infinity+Infinity*i', Complex(inf,inf).to_s)
      assert_equal('Infinity-Infinity*i', Complex(inf,-inf).to_s)
    end
