      e = Enumerator.new { |y| y.yield 1, 2 }
      args = nil
      e.lazy.with_index.each { |*a| args = a }
      args.should == [[[1, 2], 0]]
