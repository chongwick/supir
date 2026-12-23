    r = Rational(5404319552844595,18014398509481984)
    r.rationalize(0.05).should == Rational(1,3)
    r.rationalize(0.001).should == Rational(3, 10)

    r = Rational(-5404319552844595,18014398509481984)
    r.rationalize(0.05).should == Rational(-1,3)
    r.rationalize(0.001).should == Rational(-3,10)
