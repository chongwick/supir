      h = nil
      {**h}.should == {}
      {a: 1, **h}.should == {a: 1}

      {**nil}.should == {}
      {a: 1, **nil}.should == {a: 1}
