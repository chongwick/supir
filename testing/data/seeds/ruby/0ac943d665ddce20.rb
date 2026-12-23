    m = ObjectSpace::WeakMap.new
    m.delete(Object.new).should == nil
