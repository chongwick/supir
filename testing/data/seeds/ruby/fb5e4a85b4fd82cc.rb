    xA4xA2 = [0xA4, 0xA2].pack('CC').force_encoding 'utf-8'
    str = String.new(xA4xA2, encoding: 'euc-jp')
    str.encoding.should == Encoding::EUC_JP
