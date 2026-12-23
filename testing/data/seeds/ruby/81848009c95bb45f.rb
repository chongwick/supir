      -> {
        Marshal.load("\x04\be:\x16NonExistentModuleo:\vObject\x00")
      }.should.raise(ArgumentError, /undefined class\/module/)
