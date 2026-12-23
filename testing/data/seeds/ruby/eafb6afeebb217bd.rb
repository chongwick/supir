        (0.1..4.5).bsearch { |x| Float::INFINITY }.should == nil
        (-5.0..4.0).bsearch { |x| -Float::INFINITY }.should == nil
