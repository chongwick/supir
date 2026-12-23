        Enumerator.new { |y| y.<<(1) }.to_a.should == [1]
        Enumerator.new { |y| y.<<(1) }.first.should == 1
