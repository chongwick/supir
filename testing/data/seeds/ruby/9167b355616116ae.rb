    r = Rational(5404319552844595,18014398509481984)
    r.rationalize(Rational(1,10)).should == Rational(1,3)
    r.rationalize(Rational(-1,10)).should == Rational(1,3)

    r = Rational(-5404319552844595,18014398509481984)
    r.rationalize(Rational(1,10)).should == Rational(-1,3)
    r.rationalize(Rational(-1,10)).should == Rational(-1,3)
