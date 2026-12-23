        Complex("a",  :sym, exception: false).should == nil
        Complex(:sym, :sym, exception: false).should == nil
        Complex(0,    :sym, exception: false).should == nil
