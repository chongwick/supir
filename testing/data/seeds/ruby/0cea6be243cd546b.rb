    a = []
    loop do
      a << 1
      redo if a.size < 2
      a << 2
      break if a.size == 3
    end
    a.should == [1, 1, 2]
