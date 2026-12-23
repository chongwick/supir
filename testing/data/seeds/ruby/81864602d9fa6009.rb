    o = Object.new
    klass = o.singleton_class
    klass.frozen?.should == false
    o.freeze
    klass.frozen?.should == true
