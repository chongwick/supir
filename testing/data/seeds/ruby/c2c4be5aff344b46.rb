      buffer = IO::Buffer.for("abcdefgh")
      slice = buffer.slice
      buffer.free
      buffer.source.should == nil
      slice.source.should.equal?(buffer)
      slice.should_not.valid?
