        a = 10
        a ||= raise('should not be executed')
        a.should == 10
