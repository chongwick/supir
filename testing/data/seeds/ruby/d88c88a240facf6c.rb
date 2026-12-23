    str = "abc".dup.force_encoding Encoding::EUC_JP
    str.match(/b/).post_match.encoding.should.equal?(Encoding::EUC_JP)
