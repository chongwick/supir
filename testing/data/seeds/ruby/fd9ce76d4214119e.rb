      IO::Buffer.string(4) do |buffer|
        -> { buffer.resize(10) }.should.raise(IO::Buffer::AccessError, "Cannot resize external buffer!")
      end
