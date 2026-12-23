      first_two = (0..Float::INFINITY).lazy.chunk { |n| n.even? }.first(2)
      first_two.should == [[true, [0]], [false, [1]]]
