    exception = begin
      raise
    rescue RuntimeError
      $!
    end

    exception.class.should == RuntimeError
    exception.message.should == ""
    exception.backtrace.first.should =~ /exception_spec/
