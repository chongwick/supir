    [-1, -4, -9999].each do |exponent|
      -> { Rational(0, 1) ** exponent }.should.raise(ZeroDivisionError, "divided by 0")
    end
