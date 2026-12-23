    locations = Thread.new { Thread.current.backtrace_locations }.value
    locations.should.instance_of?(Array)
    locations.should_not.empty?
    locations.each { |loc| loc.should.instance_of?(Thread::Backtrace::Location) }
