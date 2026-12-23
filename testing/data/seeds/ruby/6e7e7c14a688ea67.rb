    obj = Object.new
    obj.freeze
    obj.singleton_class.frozen?.should == true
