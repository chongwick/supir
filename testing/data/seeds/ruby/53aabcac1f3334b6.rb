    caller_locations(1.1, 1.1).map(&:to_s).should == caller(1, 1).map(&:to_s)
    caller_locations(1.1..1.1).map(&:to_s).should == caller(1..1).map(&:to_s)
