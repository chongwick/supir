    a = []
    if true
      a << 123
    else
      a << 456
    end
    a.should == [123]
