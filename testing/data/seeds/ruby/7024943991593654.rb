    o = Object.new
    c = o.singleton_class
    c.frozen?.should == false
    o.freeze
    c.frozen?.should == true
