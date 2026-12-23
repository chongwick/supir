    caller_locations(100).should == nil
    caller_locations(100..-1).should == nil
