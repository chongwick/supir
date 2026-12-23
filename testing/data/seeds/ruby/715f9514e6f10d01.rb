    o = Object.new
    o.freeze
    o2 = o.clone(freeze: false)
    o2.singleton_class.frozen?.should == false
