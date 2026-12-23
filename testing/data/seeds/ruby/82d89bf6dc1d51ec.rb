        -> {
          Marshal.load("\x04\bI/\nhello\x00\a:\x06EF:\x11@regexp_ivar[\x06i/")
        }.should.raise(FrozenError)
