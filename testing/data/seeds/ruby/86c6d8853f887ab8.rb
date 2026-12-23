      method = Object.new.method(:method)
      method.freeze
      method.frozen?.should == true
      method.dup.frozen?.should == false
