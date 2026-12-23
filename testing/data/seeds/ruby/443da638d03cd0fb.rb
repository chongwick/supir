    "à".match(/[[:xdigit:]]/).should == nil
    "g".match(/[[:xdigit:]]/).should == nil
    "X".match(/[[:xdigit:]]/).should == nil
