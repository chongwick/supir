      (Rational(3, 4) ** Rational(1, 1)).should.eql?(Rational(3, 4))
      (Rational(3, 4) ** Rational(2, 1)).should.eql?(Rational(9, 16))
      (Rational(3, 4) ** Rational(-1, 1)).should.eql?(Rational(4, 3))
      (Rational(3, 4) ** Rational(-2, 1)).should.eql?(Rational(16, 9))
