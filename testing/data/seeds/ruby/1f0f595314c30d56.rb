      a, b, *c, d, e = *1
      [a, b, c, d, e].should == [1, nil, [], nil, nil]
