        inf = Float::INFINITY
        (..inf).bsearch { |x| true }.should == -inf
        (...inf).bsearch { |x| true }.should == -inf
        (..-inf).bsearch { |x| true }.should == -inf
        (...-inf).bsearch { |x| true }.should == nil
