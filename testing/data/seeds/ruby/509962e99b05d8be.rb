      eval("proc { it }").parameters.should == [[:opt, nil]]
      eval("lambda { it }").parameters.should == [[:req]]
