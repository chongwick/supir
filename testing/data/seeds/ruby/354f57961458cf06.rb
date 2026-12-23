    map = ObjectSpace::WeakKeyMap.new
    key1, key2 = %w[a a].map(&:upcase)
    ref = "x"
    map[key1] = ref
    map.key?(key2).should == true
