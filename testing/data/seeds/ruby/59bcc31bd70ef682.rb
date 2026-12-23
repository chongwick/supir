    map = ObjectSpace::WeakKeyMap.new

    map[1].should == nil
    map[1.0].should == nil
    map[:a].should == nil
    map[true].should == nil
    map[false].should == nil
    map[nil].should == nil
