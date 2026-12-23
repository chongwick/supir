      lazy = [0, 1].lazy.take(1)
      lazy.force.should == [0]
      lazy.force.should == [0]
