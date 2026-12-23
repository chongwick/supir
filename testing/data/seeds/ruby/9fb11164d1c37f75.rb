        eval("(0.1..)").bsearch { |x| Float::INFINITY }.should == nil
        eval("(-5.0..)").bsearch { |x| -Float::INFINITY }.should == nil
