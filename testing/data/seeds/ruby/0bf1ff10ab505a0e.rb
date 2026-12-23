      buffer = IO::Buffer.new(4)
      buffer.free
      buffer.null?.should == true
