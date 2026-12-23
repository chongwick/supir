    f = 0.3
    f.rationalize(0.05).should == Rational(1,3)
    f.rationalize(0.001).should == Rational(3, 10)

    f = -f
    f.rationalize(0.05).should == Rational(-1,3)
    f.rationalize(0.001).should == Rational(-3,10)
