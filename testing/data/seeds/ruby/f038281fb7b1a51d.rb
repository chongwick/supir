        flags = IO::Buffer::INTERNAL | IO::Buffer::MAPPED
        -> { IO::Buffer.new(10, flags) }.should.raise(ArgumentError, "Flags can't include both IO::Buffer::INTERNAL and IO::Buffer::MAPPED!")
