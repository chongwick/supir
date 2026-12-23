        Integer("999", 2, exception: false).should == nil
        Integer("abc", 10, exception: false).should == nil
