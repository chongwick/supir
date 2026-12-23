        eval("(-2.0..)").bsearch { |x| -1 }.should == nil
        eval("(-2.0...)").bsearch { |x| -1 }.should == nil
