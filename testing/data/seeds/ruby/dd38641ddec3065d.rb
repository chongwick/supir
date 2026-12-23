      object = Marshal.load("\x04\be:\x0FEnumerableo:\vObject\x00", freeze: true)
      object.should.frozen?
