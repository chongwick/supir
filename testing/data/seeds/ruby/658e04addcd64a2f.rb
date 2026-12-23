    Thread.current.backtrace(2..-1).should == Thread.current.backtrace[2..-1]
    Thread.current.backtrace(2..-2).should == Thread.current.backtrace[2..-2]
