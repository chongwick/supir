      ary = [1, 2]

      (a = *ary).should == [1, 2]
      a.should_not.equal?(ary)
