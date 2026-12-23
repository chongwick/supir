    begin
      raise StandardError
    rescue => exception
      exception.class.should == StandardError
    end
