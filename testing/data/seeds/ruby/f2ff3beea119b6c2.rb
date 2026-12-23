    m = ObjectSpace::WeakKeyMap.new
    key = "foo".upcase
    value = Object.new
    m[key] = value

    m.delete("foo".upcase).should == value
    m.key?(key).should == false
