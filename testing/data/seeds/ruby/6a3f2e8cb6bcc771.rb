    [Rational(-1, 1), Rational(-3, 1)].each do |exponent|
      -> { Rational(0, 1) ** exponent }.should.raise(ZeroDivisionError, "divided by 0")
    end
