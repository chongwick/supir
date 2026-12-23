    a = "\u3042"
    b = "\xff".dup.force_encoding "binary"

    -> { "#{a} #{b}" }.should.raise(Encoding::CompatibilityError)
