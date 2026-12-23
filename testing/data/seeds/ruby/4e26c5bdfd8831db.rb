        Complex("a", "b", exception: false).should == nil
        Complex("a", 0, exception: false).should == nil
        Complex(0, "b", exception: false).should == nil
