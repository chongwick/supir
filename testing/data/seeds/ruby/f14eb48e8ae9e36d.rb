      e = Enumerator.new { |y| y.yield 1, 2 }
      e.compact.should == [[1, 2]]
