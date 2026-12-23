      5.remainder(3).should == 2
      5.remainder(3.0).should == 2.0
      5.remainder(Rational(3, 1)).should == Rational(2, 1)
