    locations = Thread.current.backtrace_locations
    locations.should.instance_of?(Array)
    locations.should_not.empty?
