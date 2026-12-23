    str = "abc".dup.force_encoding Encoding::ISO_8859_1
    str.match(/a/).pre_match.encoding.should.equal?(Encoding::ISO_8859_1)
