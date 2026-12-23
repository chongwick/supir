    m = ObjectSpace::WeakKeyMap.new
    m.delete(Object.new).should == nil
