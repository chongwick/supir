    c = true
    a = [1, 2]
    while c
      a[1] += begin
        break if c
        c = false
      end
    end.should == nil
    a.should == [1, 2]
