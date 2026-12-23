        (..-0.1).bsearch { |x| x > 0.0 }.should == nil
        (...-0.1).bsearch { |x| x > 0.0 }.should == nil
