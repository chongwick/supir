    begin
      raise RuntimeError
    rescue => exception
      exception.class.should == RuntimeError
    end
