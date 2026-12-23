    exception = begin
      raise
    rescue RuntimeError
      $!
    end

    exception.backtrace_locations.first.path.should =~ /backtrace_locations_spec/
