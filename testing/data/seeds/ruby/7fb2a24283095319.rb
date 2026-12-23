    struct = Struct.new(:x, :y, :z)
    s = struct.new(10, 20, 30)

    s.deconstruct_keys([0, 3]).should == {0 => 10}
