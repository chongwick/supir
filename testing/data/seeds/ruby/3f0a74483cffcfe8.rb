    eval('0xffr').should == Rational(255, 1)
    eval('-0xffr').should == Rational(-255, 1)
