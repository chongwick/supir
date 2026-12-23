    -> {
      /(.)(.)(\d+)(\d)/.match("THX1138: The Movie").values_at(Object.new)
    }.should.raise(TypeError, "no implicit conversion of Object into Integer")
