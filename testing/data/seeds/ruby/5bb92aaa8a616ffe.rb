    omit = Thread.current.backtrace.length
    Thread.current.backtrace(omit).should == []
