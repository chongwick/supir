    str = 'abc'.dup.force_encoding("ISO-2022-JP")
    pattern = 'b'.dup.force_encoding("EUC-JP")

    -> { str.rindex(pattern) }.should.raise(Encoding::CompatibilityError, "incompatible character encodings: ISO-2022-JP and EUC-JP")
