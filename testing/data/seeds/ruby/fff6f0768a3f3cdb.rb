    struct = Struct.new(:x, :y)
    obj = struct.new(1, 2)

    obj.deconstruct_keys(nil).should == {x: 1, y: 2}
