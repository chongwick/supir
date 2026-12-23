      a, b, c = 1, 2, 3
      h = {a:}
      {a: 1}.should == h
      h = {a:, b:, c:}
      {a: 1, b: 2, c: 3}.should == h
