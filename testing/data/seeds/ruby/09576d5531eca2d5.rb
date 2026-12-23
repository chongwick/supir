      e = Enumerator.new { |y| y.yield; y.yield :v }
      e.compact.should == [:v]
