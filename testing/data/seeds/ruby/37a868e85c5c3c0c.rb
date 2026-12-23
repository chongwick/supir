      multi = [[1, 2], [3, 4, 5], [6, 7, 8, 9]]
      multi.find { |e| e == [1, 2] }.should == [1, 2]
