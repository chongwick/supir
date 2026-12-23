    path = "abc".encode(Encoding::EUC_JP)
    File.path(path).encoding.should == Encoding::EUC_JP
