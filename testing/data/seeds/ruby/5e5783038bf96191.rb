      visited = []
      [1, 2, 3, 4, 5].rfind { |x| visited << x; x == 3 }
      visited.should == [5, 4, 3]
