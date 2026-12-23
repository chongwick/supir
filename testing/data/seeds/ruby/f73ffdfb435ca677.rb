    begin
      raise
    rescue
      $@ = []
      $@.should == []
    end
