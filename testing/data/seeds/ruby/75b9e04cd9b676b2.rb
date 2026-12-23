    i = 0
    ar = []
    ecl = Thread.each_caller_location do |x|
      ar << x
      i += 1
      break x if i == 2
    end

    ar.map(&:to_s).should == caller_locations(1, 2).map(&:to_s)
    ecl.should.is_a?(Thread::Backtrace::Location)
