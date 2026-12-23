    begin
      raise
    rescue
    end

    $@.should == nil
