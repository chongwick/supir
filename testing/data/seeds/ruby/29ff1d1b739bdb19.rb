      buffer = IO::Buffer.new(4)
      buffer.free

      buffer.null?.should == true
      buffer.empty?.should == true
      buffer.valid?.should == true
      buffer.get_string.should == ""
