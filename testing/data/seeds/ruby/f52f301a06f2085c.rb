        (1.0..3.0).bsearch { |x| 3.0 - x }.should == 3.0
        (1.0...3.0).bsearch { |x| 3.0.prev_float - x }.should == 3.0.prev_float
        (1.0..3.0).bsearch { |x| 1.0 - x }.should == 1.0
        (1.0...3.0).bsearch { |x| 1.0 - x }.should == 1.0
