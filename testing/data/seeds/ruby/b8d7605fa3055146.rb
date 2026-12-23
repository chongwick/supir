    map = ObjectSpace::WeakKeyMap.new
    key1, key2 = %w[a b].map(&:upcase)
    ref1, ref2 = %w[x y]

    map[key1] = ref1
    map.key?(key1).should == true
    map[key1] = ref1
    map.key?(key1).should == true
    map[key2] = ref2
    map.key?(key2).should == true
