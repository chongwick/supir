    a = []
    loop do
      a << 1
      redo if a.size == 1
      a << 2
      next if a.size == 3
      a << 3
      break if a.size > 6
    end
    a.should == [1, 1, 2, 1, 2, 3, 1, 2, 3]
