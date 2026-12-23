    struct = Struct.new(:x, :y)
    s = struct.new(1, 2)

    s.deconstruct_keys([:a, :x]).should == {}
    s.deconstruct_keys([:x, :a]).should == {x: 1}
