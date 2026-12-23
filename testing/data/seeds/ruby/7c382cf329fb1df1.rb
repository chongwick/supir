    map = ObjectSpace::WeakKeyMap.new
    key1, key2 = %w[a b].map(&:upcase)
    ref1, ref2 = %w[x y]
    map[key1] = ref1
    map[key1].should == ref1
    map[key1] = ref1
    map[key1].should == ref1
    map[key2] = ref2
    map[key1].should == ref1
    map[key2].should == ref2
