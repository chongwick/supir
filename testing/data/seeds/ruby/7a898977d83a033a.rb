      e = Enumerator.new { |y| y.yield }
      args = nil
      e.lazy.with_index.each { |*a| args = a }
      args.should == [[nil, 0]]
