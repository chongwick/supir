        flags = IO::Buffer::INTERNAL | IO::Buffer::EXTERNAL
        -> { IO::Buffer.new(10, flags) }.should.raise(ArgumentError, "IO::Buffer::EXTERNAL can't be used with IO::Buffer.new!")
