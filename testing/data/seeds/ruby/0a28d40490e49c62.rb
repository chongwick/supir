    a = []
    -> {
      a << 1
      next
      a << 2
    }.call
    a.should == [1]
