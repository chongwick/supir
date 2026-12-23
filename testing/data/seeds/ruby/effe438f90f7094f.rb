    ret = defined?(self)
    ret.should == "self"
    ret.frozen?.should == true
