        flags = IO::Buffer::INTERNAL | IO::Buffer::SHARED
        -> { IO::Buffer.new(10, flags) }.should.raise(ArgumentError, "IO::Buffer::SHARED and IO::Buffer::PRIVATE require IO::Buffer::MAPPED!")

        flags = IO::Buffer::INTERNAL | IO::Buffer::PRIVATE
        -> { IO::Buffer.new(10, flags) }.should.raise(ArgumentError, "IO::Buffer::SHARED and IO::Buffer::PRIVATE require IO::Buffer::MAPPED!")
