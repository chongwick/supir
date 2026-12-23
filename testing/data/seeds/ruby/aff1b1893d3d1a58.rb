    proc { |x, | }.parameters.should == [[:opt, :x]]
    -> x { }.parameters.should == [[:req, :x]]
