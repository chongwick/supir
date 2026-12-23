    "abc".dup.force_encoding(Encoding::EUC_JP) =~ /(b)/
    $1.encoding.should.equal?(Encoding::EUC_JP)
