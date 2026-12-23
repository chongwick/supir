    Module.new.singleton_class.name.should == nil
    String.singleton_class.name.should == nil
    Object.new.singleton_class.name.should == nil
