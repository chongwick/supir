      buffer = IO::Buffer.for("abcdefgh")
      source = buffer.source
      transferred = nil
      begin
        transferred = buffer.transfer
        buffer.source.should == nil
        transferred.source.should.equal?(source)
      ensure
        transferred&.free
        buffer.free
      end
