        eval("(-0.2..)").bsearch { |x| true }.should == -0.2
        eval("(-0.2...)").bsearch { |x| true }.should == -0.2
