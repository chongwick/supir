    -> {
      ['bar', 'foobar'].one?(/foo/) { false }.should == true
    }.should complain(/given block not used/)
