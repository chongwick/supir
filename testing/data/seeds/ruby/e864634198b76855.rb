    a = []
    if false
      a << 123
    else
      a << 456
    end
    a.should == [456]
