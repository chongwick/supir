    ec = Encoding::Converter.new("utf-8", "us-ascii")
    -> { ec.replacement = nil }.should.raise(TypeError)
