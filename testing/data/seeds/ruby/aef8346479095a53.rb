      ret = []
      Set[1, 2].divide { |x, y| ret << [x, y] }
      ret.sort.should == [[1, 1], [1, 2], [2, 1], [2, 2]]
