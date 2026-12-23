        Enumerator.new { |y| y.yield(1, 2) }.to_a.should == [[1, 2]]
        Enumerator.new { |y| y.yield(1, 2) }.first.should == [1, 2]
