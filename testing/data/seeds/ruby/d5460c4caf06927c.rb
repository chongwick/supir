    -> {
      [4, 2, 1, 5, 1, 3].rindex(5) { |x| x < 2 }.should == 3
    }.should complain(/given block not used/)
