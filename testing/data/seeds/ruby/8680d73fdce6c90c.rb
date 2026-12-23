    begin
      raise
    rescue RuntimeError => e
      e.backtrace_locations.unshift "backtrace first"
      e.backtrace_locations[0].should == "backtrace first"
    end
