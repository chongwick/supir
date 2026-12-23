        eval("(0.1..)").bsearch { |x| x < 0.0 }.should == nil
        eval("(0.1...)").bsearch { |x| x < 0.0 }.should == nil
