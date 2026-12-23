    a = BasicObject.new
    a.instance_eval { self }.equal?(a).should == true
