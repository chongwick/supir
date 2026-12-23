    a = BasicObject.new
    a.instance_exec { self }.equal?(a).should == true
