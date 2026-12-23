    method = Kernel.instance_method(:method)
    method.super_method.should == nil
