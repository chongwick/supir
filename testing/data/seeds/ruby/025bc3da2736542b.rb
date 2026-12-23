    str = "文字化け".encode('euc-jp')
    /#{str}/.encoding.should == Encoding::EUC_JP
