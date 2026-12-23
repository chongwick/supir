    map = ObjectSpace::WeakKeyMap.new
    key = Object.new
    map[key] = nil
    map.key?(key).should == true
