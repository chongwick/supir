        Rational(:sym, :sym, exception: false).should == nil
        Rational("abc", :sym, exception: false).should == nil
