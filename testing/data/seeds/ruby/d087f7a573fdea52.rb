      buffer = IO::Buffer.new(8)
      slice = buffer.slice(2, 4).slice(1, 2)
      buffer.freeze

      slice.should.readonly?
      -> { slice.set_string("test") }.should.raise(IO::Buffer::AccessError)
