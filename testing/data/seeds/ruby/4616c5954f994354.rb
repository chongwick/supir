    "abc".dup.force_encoding(Encoding::EUC_JP) =~ /(b)/
    $+.encoding.should.equal?(Encoding::EUC_JP)
