    omit = Thread.current.backtrace_locations.length
    Thread.current.backtrace_locations(omit).should == []
