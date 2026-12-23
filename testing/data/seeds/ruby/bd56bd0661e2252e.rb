      visited = []
      [1, 2, 3].find { |element| visited << element; false }
      visited.should == [1, 2, 3]
