    struct = Struct.new(:x, :y)
    s = struct.new(1, 2)

    s.deconstruct_keys([3, 0]).should == {}
    s.deconstruct_keys([0, 3]).should == {0 => 1}
