        a = nil
        a &&= raise('should not be executed')
        a.should == nil
