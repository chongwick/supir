    key = [1, 2, 3]
    new_hash = { key => 1 }.transform_values(&:succ)
    new_hash[key].should == 2
    new_hash.keys[0].should.equal?(key)
