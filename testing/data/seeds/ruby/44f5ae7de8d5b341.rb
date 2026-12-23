    o = Object.new
    o.freeze
    klass = o.singleton_class
    klass.frozen?.should == true
