    struct = Struct.new(nil, :foo)
    struct.new("bar").foo.should == "bar"
    struct.should.is_a?(Class)
    struct.name.should == nil
