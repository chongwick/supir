    begin
      raise
    rescue
      $@.should.instance_of?(Array)
      $@.should == $!.backtrace
    end
