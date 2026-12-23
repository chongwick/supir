    m = ObjectSpace::WeakKeyMap.new
    key = Object.new
    value = Object.new
    m[key] = value

    m.delete(key).should == value
    m.key?(key).should == false
