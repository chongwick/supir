    ret = defined?(x = 2)
    ret.should == "assignment"
    ret.frozen?.should == true
