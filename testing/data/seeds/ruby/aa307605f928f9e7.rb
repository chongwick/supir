    Thread.current.backtrace(1.1, 1.1).should == Thread.current.backtrace(1, 1)
    Thread.current.backtrace(1.1..1.1).should == Thread.current.backtrace(1..1)
