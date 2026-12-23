      e = Enumerator.new { |y| y.yield 1, 2 }
      seen = []
      e.lazy.with_index { |v, i| seen << [v, i] }.force
      seen.should == [[[1, 2], 0]]
