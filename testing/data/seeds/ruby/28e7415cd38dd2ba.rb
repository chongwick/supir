    struct = Struct.new(:x, :y, :z)
    s = struct.new(10, 20, 30)

    s.deconstruct_keys([0, 1, 2]).should == {0 => 10, 1 => 20, 2 => 30}
    s.deconstruct_keys([0, 1]   ).should == {0 => 10, 1 => 20}
    s.deconstruct_keys([0]      ).should == {0 => 10}
    s.deconstruct_keys([-1]     ).should == {-1 => 30}
