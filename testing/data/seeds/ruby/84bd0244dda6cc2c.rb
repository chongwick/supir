        inf = Float::INFINITY
        eval("(inf..)").bsearch { |x| 1 }.should == nil
        eval("(inf...)").bsearch { |x| 1 }.should == nil
        eval("(inf..)").bsearch { |x| x == inf ? 0 : 1 }.should == inf
        eval("(inf...)").bsearch { |x| x == inf ? 0 : 1 }.should == nil
        eval("(-inf..)").bsearch { |x| x == -inf ? 0 : -1 }.should == -inf
        eval("(-inf...)").bsearch { |x| x == -inf ? 0 : -1 }.should == -inf
        eval("(-inf..)").bsearch { |x| 3 - x }.should == 3
        eval("(-inf...)").bsearch { |x| 3 - x }.should == 3
        eval("(0.0...)").bsearch { 0 }.should != inf
