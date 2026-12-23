    "".should.include?("")
    "".dup.force_encoding("EUC-JP").should.include?("")
    "".should.include?("".dup.force_encoding("EUC-JP"))
    "".dup.force_encoding("EUC-JP").should.include?("".dup.force_encoding("EUC-JP"))
