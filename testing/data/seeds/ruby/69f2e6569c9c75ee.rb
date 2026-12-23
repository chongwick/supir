      -> {
        Marshal.load("\x04\be:\vStringo:\vObject\x00")
      }.should.raise(ArgumentError)
