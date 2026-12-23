    method = Object.new.method(:method)
    method.freeze
    method.frozen?.should == true
    method.clone.frozen?.should == true
