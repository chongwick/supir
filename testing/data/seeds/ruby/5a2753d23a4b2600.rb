      buffer = IO::Buffer.new(4)
      buffer.set_string("test")
      buffer.freeze

      -> { buffer.resize(8) }.should.raise(FrozenError)
      buffer.size.should == 4
      buffer.get_string.should == "test"
