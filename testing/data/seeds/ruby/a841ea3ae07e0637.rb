        inf = Float::INFINITY
        eval("(inf..)").bsearch { |x| true }.should == inf
        eval("(inf...)").bsearch { |x| true }.should == nil
        eval("(-inf..)").bsearch { |x| true }.should == -inf
        eval("(-inf...)").bsearch { |x| true }.should == -inf
