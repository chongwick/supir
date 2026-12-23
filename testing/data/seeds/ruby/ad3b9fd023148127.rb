        (0..4).bsearch { |x| Float::INFINITY }.should == nil
        (0..4).bsearch { |x| -Float::INFINITY }.should == nil
