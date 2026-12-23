    locations1 = Thread.current.backtrace
    locations2 = Thread.current.backtrace(2)
    locations1[2..-1].length.should == locations2.length
    locations1[2..-1].map(&:to_s).should == locations2.map(&:to_s)
