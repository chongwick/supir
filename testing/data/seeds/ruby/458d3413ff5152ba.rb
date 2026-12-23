        Rational(:sym, 1, exception: false).should == nil
        Rational("abc", 1, exception: false).should == nil
