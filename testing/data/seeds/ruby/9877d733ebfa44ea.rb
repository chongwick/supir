        Enumerator.new { |y| y.yield(1) }.to_a.should == [1]
        Enumerator.new { |y| y.yield(1) }.first.should == 1
