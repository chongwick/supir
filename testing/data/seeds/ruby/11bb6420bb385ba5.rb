        (..10).bsearch { |x| x >= 2 }.should == 2
        (...-1).bsearch { |x| x >= -10 }.should == -10
