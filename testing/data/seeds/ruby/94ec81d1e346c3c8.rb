    Rational(3, 4).to_f.should.eql?(0.75)
    Rational(3, -4).to_f.should.eql?(-0.75)
    Rational(-1, 4).to_f.should.eql?(-0.25)
    Rational(-1, -4).to_f.should.eql?(0.25)
