        Rational("a", "b", exception: false).should == nil
        Rational("a", 0, exception: false).should == nil
        Rational(0, "b", exception: false).should == nil
