        Enumerator.new { |y| y.<<([1]) }.to_a.should == [[1]]
        Enumerator.new { |y| y.<<([1]) }.first.should == [1]

        Enumerator.new { |y| y.<<([1, 2]) }.to_a.should == [[1, 2]]
        Enumerator.new { |y| y.<<([1, 2]) }.first.should == [1, 2]
