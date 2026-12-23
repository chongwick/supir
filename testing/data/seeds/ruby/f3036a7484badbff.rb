        flags = IO::Buffer::SHARED | IO::Buffer::PRIVATE
        -> { IO::Buffer.new(10, flags) }.should.raise(ArgumentError, "Flags can't include both IO::Buffer::SHARED and IO::Buffer::PRIVATE!")
