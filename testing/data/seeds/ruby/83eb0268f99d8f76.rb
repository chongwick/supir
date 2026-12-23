      proc { |a| a }.call([1, 2]).should == [1, 2]
      proc { |a, b| [a, b] }.call([1, 2], 3).should == [[1,2], 3]
