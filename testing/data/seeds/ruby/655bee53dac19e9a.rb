    -> {
      Rational(3, 5) % Rational(0, 1)
    }.should.raise(ZeroDivisionError)

    -> {
      Rational(0, 1) % Rational(0, 1)
    }.should.raise(ZeroDivisionError)

    -> {
      Rational(3, 5) % 0
    }.should.raise(ZeroDivisionError)
