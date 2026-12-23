    BasicObject.superclass.should == nil
    Object.superclass.should == BasicObject
    Class.superclass.should == Module
    Class.new.superclass.should == Object
    Class.new(String).superclass.should == String
    Class.new(Integer).superclass.should == Integer
