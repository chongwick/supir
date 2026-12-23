    struct = Struct.new(:x, :y)
    s = struct.new(1, 2)

    s.deconstruct_keys(['x', 'y']).should == {'x' => 1, 'y' => 2}
