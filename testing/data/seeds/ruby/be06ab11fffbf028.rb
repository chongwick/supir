    ec = Encoding::Converter.new("utf-8", "euc-jp")
    ec.convert("\u3042".dup.force_encoding('UTF-8')).should == \
      "\xA4\xA2".dup.force_encoding('EUC-JP')
