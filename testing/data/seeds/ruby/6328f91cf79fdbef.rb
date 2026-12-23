    char1 = 'a'.dup.force_encoding("EUC-JP")
    char2 = 'b'.dup.force_encoding("ISO-2022-JP")
    -> { char1.upto(char2) {} }.should.raise(Encoding::CompatibilityError, "incompatible character encodings: EUC-JP and ISO-2022-JP")
