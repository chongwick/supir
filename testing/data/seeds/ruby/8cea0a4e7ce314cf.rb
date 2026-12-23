        eval("(0.3..)").bsearch { |x| 1 }.should == nil
        eval("(0.3...)").bsearch { |x| 1 }.should == nil
