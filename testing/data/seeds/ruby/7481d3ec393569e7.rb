      nil.frozen?.should == true
      true.frozen?.should == true
      false.frozen?.should == true

      nil.freeze
      true.freeze
      false.freeze
