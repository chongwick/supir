      buffer = IO::Buffer.for("test")
      buffer.freeze

      -> { buffer.advance(1) }.should.raise(FrozenError)
      buffer.get_string.should == "test"
