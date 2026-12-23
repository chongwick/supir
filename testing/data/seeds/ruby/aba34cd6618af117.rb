      buffer = IO::Buffer.new(4)
      buffer.set_string("test")
      buffer.freeze

      -> { buffer.free }.should.raise(FrozenError)
      buffer.null?.should == false
      buffer.get_string.should == "test"
