    struct = Struct.new(:x, :y, :z)
    s = struct.new(1, 2, 3)

    s.deconstruct_keys([:x, :y]).should == {x: 1, y: 2}
    s.deconstruct_keys([:x]    ).should == {x: 1}
    s.deconstruct_keys([]      ).should == {}
