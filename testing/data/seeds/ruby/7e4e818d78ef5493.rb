        inf = Float::INFINITY
        (..-inf).bsearch { |x| 1 }.should == nil
        (...-inf).bsearch { |x| 1 }.should == nil
        (..inf).bsearch { |x| x == inf ? 0 : 1 }.should == inf
        (...inf).bsearch { |x| x == inf ? 0 : 1 }.should == nil
        (..-inf).bsearch { |x| x == -inf ? 0 : -1 }.should == -inf
        (...-inf).bsearch { |x| x == -inf ? 0 : -1 }.should == nil
        (..inf).bsearch { |x| 3 - x }.should == 3
        (...inf).bsearch { |x| 3 - x }.should == 3
