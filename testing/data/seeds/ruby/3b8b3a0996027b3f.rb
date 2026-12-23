    c = true
    a = [1, 2]
    while c
      a[1] +=
        (
          break if c
          c = false
        )
    end.should == nil
    a.should == [1, 2]
