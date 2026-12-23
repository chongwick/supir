      proc = Proc.new { }
      proc.freeze
      proc.frozen?.should == true
      proc.clone.frozen?.should == true
