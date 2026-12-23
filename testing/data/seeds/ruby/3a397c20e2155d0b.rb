    buffer = IO::Buffer.new(4)
    buffer.locked do
      -> { buffer.free }.should.raise(IO::Buffer::LockedError, "Buffer is locked!")
    end
    buffer.free
    buffer.null?.should == true
