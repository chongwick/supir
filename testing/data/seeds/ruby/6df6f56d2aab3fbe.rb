    path = "foo/bar".encode(Encoding::EUC_JP)
    File.absolute_path(path).encoding.should == Encoding::EUC_JP
    File.absolute_path(path, "dir".encode(Encoding::EUC_JP)).encoding.should == Encoding::EUC_JP
