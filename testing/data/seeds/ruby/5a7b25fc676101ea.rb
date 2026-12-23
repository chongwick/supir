      visited = []
      [1, 2, 3].rfind { |x| visited << x; false }
      visited.should == [3, 2, 1]
