    Thread.current.backtrace(100).should == nil
    Thread.current.backtrace(100..-1).should == nil
