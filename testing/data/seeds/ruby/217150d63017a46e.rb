    path1 = "foo".encode(Encoding::EUC_JP)
    path2 = "bar".encode(Encoding::EUC_JP)
    File.join(path1, path2).encoding.should == Encoding::EUC_JP
