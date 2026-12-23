    locations1 = Thread.current.backtrace_locations(0)
    locations2 = Thread.current.backtrace_locations((..5))
    locations2.map(&:to_s)[eval("(2..)")].should == locations1[(..5)].map(&:to_s)[eval("(2..)")]
