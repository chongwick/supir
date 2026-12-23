    Hash.new(5).default.should == 5
    Hash.new({}).default.should == {}
