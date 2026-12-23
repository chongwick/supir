    c = Struct.new
    c.should.is_a?(Class)
    c.superclass.should == Struct
