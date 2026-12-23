        eval("(-0.0..)").bsearch { |x| nil }.should == nil
        eval("(-0.0...)").bsearch { |x| nil }.should == nil
