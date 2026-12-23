    a = 123
    if false
      b = a+1
    else
      b = a+2
    end
    b.should == 125
