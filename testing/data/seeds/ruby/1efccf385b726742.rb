      a = []
      a[1], a[2] = 1, 2
      a.should == [nil, 1, 2]

      # with splatted argument
      a = []
      a[*[1]], a[*[2]] = 1, 2
      a.should == [nil, 1, 2]
