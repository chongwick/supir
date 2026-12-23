        Enumerator.new { |y| y.yield([1]) }.to_a.should == [[1]]
        Enumerator.new { |y| y.yield([1]) }.first.should == [1]

        Enumerator.new { |y| y.yield([1, 2]) }.to_a.should == [[1, 2]]
        Enumerator.new { |y| y.yield([1, 2]) }.first.should == [1, 2]
