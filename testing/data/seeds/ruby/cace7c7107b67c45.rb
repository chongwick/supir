    locations1 = Thread.current.backtrace
    locations2 = Thread.current.backtrace(2, 3)
    locations1[2..4].map(&:to_s).should == locations2.map(&:to_s)
