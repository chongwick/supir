    c = true
    a = []
    while c
      a[1] ||=
        (
          break if c
          c = false
        )
    end.should == nil
