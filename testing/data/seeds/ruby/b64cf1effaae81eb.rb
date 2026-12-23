    begin
      raise "raise"
    rescue *(RuntimeError) => e
      :expected
    end.should == :expected
