    begin
      raise 'foo'
    rescue
      v = 3
    ensure
      v = 2
    end.should == 3
