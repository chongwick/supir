        (..5.0).bsearch { |x| Float::INFINITY }.should == nil
        (..7.0).bsearch { |x| -Float::INFINITY }.should == nil
