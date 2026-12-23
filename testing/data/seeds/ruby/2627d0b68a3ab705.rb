    map = ObjectSpace::WeakKeyMap.new

    map.delete(1).should == nil
    map.delete(1.0).should == nil
    map.delete(:a).should == nil
    map.delete(true).should == nil
    map.delete(false).should == nil
    map.delete(nil).should == nil
