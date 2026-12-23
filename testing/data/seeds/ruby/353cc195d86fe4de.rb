    struct = Struct.new(:x, :y)
    s = struct.new(1, 2)

    s.deconstruct_keys([0, :x]).should == {0 => 1, :x => 1}
