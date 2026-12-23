    (Rational(3, 4) / 0.75).should.eql?(1.0)
    (Rational(3, 4) / 0.25).should.eql?(3.0)
    (Rational(3, 4) / 0.3).should.eql?(2.5)

    (Rational(-3, 4) / 0.3).should.eql?(-2.5)
    (Rational(3, -4) / 0.3).should.eql?(-2.5)
    (Rational(3, 4) / -0.3).should.eql?(-2.5)
