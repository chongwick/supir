      eval("proc { it }").parameters.should == [[:opt]]
      eval("lambda { it }").parameters.should == [[:req]]
