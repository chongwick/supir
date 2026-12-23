    assert_equal([Rational(2),Rational(1)], Rational(1).coerce(2))
    assert_equal([Rational(2.2),Rational(1)], Rational(1).coerce(2.2))
    assert_equal([Rational(2),Rational(1)], Rational(1).coerce(Rational(2)))

    assert_nothing_raised(TypeError, '[Bug #5020] [ruby-dev:44088]') do
      Rational(1,2).coerce(Complex(1,1))
    end

    assert_raise(ZeroDivisionError) do
      1 / 0r.coerce(0+0i)[0]
    end
    assert_raise(ZeroDivisionError) do
      1 / 0r.coerce(0.0+0i)[0]
    end
