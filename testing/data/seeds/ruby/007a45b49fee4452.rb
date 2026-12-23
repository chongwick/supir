        (..10).bsearch { |x| x >= 2 }.should == 2
        (..10).bsearch { |x| x >= 1 }.should == 1
