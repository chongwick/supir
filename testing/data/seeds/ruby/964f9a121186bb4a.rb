    method = Class.instance_method(:instance_method)
    method.freeze
    method.frozen?.should == true
    method.clone.frozen?.should == true
