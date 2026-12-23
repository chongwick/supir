    Complex(1,0).rationalize.should == Rational(1,1)
    Complex(2<<63+5).rationalize.should == Rational(2<<63+5,1)
