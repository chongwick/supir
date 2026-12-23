    path = "abc".encode(Encoding::UTF_32BE)
    -> { File.path(path) }.should.raise Encoding::CompatibilityError
