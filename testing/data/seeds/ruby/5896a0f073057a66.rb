    f = 0.3
    f.rationalize(Rational(1,10)).should == Rational(1,3)
    f.rationalize(Rational(-1,10)).should == Rational(1,3)

    f = -f
    f.rationalize(Rational(1,10)).should == Rational(-1,3)
    f.rationalize(Rational(-1,10)).should == Rational(-1,3)
