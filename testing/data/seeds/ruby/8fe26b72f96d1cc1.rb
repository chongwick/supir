    (Rational(3, 4) / 0.0).infinite?.should.eql?(1)
    (Rational(-3, -4) / 0.0).infinite?.should.eql?(1)

    (Rational(-3, 4) / 0.0).infinite?.should.eql?(-1)
    (Rational(3, -4) / 0.0).infinite?.should.eql?(-1)
