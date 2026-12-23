    -> { [65].pack("ccc", buffer: []) }.should.raise(
      TypeError, "buffer must be String, not Array")
