    map = ObjectSpace::WeakMap.new
    key = Object.new
    map[key] = nil
    map.size.should == 1
    map.include?(key).should == true
