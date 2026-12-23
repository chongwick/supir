      -> {
        ['bar', 'foobar'].any?(/bar/) { false }.should == true
      }.should complain(/given block not used/)
