    locations1 = Thread.current.backtrace_locations(0)
    locations2 = Thread.current.backtrace_locations(eval("(2..)"))
    locations2.map(&:to_s).should == locations1[2..-1].map(&:to_s)
