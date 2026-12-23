    locations = Thread.current.backtrace_locations
    locations.each { |loc| loc.should.instance_of?(Thread::Backtrace::Location) }
