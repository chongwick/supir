      visited = []
      [1, 2, 3, 4, 5].find { |x| visited << x; x == 3 }
      visited.should == [1, 2, 3]
