    -> {
      BasicObject.new("This", "makes it easier", "to call super", "from other constructors")
    }.should.raise(ArgumentError)
