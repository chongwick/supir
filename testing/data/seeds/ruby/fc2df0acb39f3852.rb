    (Rational(3, 4) / Rational(3, 4)).should.eql?(Rational(1, 1))
    (Rational(2, 4) / Rational(1, 4)).should.eql?(Rational(2, 1))

    (Rational(2, 4) / 2).should == Rational(1, 4)
    (Rational(6, 7) / -2).should == Rational(-3, 7)
