        eval("(0..)").bsearch { |x| x >= 2 }.should == 2
        eval("(-1.2..)").bsearch { |x| x >= 1 }.should == 1
