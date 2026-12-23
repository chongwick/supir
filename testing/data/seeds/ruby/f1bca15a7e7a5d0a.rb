    "a".should.include?("")
    "a".dup.force_encoding("EUC-JP").should.include?("")
    "a".should.include?("".dup.force_encoding("EUC-JP"))
    "a".dup.force_encoding("EUC-JP").should.include?("".dup.force_encoding("EUC-JP"))
