      data = "\004\bd:\020UserDefined\0"

      -> { Marshal.load(data) }.should.raise(ArgumentError)
