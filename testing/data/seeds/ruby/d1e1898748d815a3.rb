    begin
      raise
    rescue
      :caught
    end.should == :caught
