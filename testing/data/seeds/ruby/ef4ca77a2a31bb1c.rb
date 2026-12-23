      lazy = [0, 1, 2, 3].lazy.drop_while { |v| v < 2 }
      lazy.force.should == [2, 3]
      lazy.force.should == [2, 3]
