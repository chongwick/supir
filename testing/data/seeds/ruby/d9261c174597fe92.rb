    -> {
      ['bar', 'foobar'].all?(/bar/) { false }.should == true
    }.should complain(/given block not used/)
