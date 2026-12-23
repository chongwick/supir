    exception_in_trace = nil
    trace = TracePoint.trace(:raise) do |tp|
      exception_in_trace = $!
    end
    begin
      raise
    rescue => e
      exception_in_trace.should == nil
      $!.should == e
    end
    trace.disable
