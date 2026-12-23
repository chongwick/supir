    r = Regexp.new("\xa4\xa2".dup.force_encoding("euc-jp"))
    Encoding.compatible?(r, "hello".dup.force_encoding("euc-jp")).should == Encoding::EUC_JP
