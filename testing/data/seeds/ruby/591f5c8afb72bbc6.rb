    map = ObjectSpace::WeakKeyMap.new

    map.getkey(1).should == nil
    map.getkey(1.0).should == nil
    map.getkey(:a).should == nil
    map.getkey(true).should == nil
    map.getkey(false).should == nil
    map.getkey(nil).should == nil
