    -> {
      ['bar', 'foobar'].none?(/baz/) { true }.should == true
    }.should complain(/given block not used/)
