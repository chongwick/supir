    r = Regexp.new("\xa4\xa2".dup.force_encoding("euc-jp"))
    Encoding.compatible?("hello".dup.force_encoding("utf-8"), r).should == Encoding::EUC_JP
