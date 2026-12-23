    m = ObjectSpace::WeakKeyMap.new

    key = Object.new
    value = Object.new
    m[key] = value

    key2 = Object.new
    value2 = Object.new
    m[key2] = value2

    m.clear

    m.key?(key).should == false
    m.key?(key2).should == false
