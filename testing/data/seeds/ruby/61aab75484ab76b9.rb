      lazy = [0, 1].lazy.drop(1)
      lazy.force.should == [1]
      lazy.force.should == [1]
