    original = Warning[:performance]
    begin
      Warning[:performance] = !original
      Warning[:performance].should == !original
    ensure
      Warning[:performance] = original
    end
