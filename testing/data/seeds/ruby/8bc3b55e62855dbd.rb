    struct = Struct.new(:make, :model)
    struct.should.is_a?(Class)
    struct.name.should == nil
