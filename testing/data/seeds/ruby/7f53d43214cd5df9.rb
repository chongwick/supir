      lazy = [0, 1].lazy.zip([2, 3])
      lazy.force.should == [[0, 2], [1, 3]]
      lazy.force.should == [[0, 2], [1, 3]]
