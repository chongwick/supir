    "abc".dup.force_encoding(Encoding::ISO_8859_1) =~ /a/
    $`.encoding.should.equal?(Encoding::ISO_8859_1)
