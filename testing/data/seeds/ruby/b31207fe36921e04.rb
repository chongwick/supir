      e = Enumerator.new { |y| y.yield; y.yield :v }
      collected = []
      e.lazy.compact.each { |*a| collected << a }
      collected.should == [[:v]]
