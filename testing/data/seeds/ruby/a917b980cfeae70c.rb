    backtrace = begin
      raise
    rescue RuntimeError
      $@
    end

    backtrace.first.should =~ /backtrace_spec/
