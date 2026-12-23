    path = "foo.bar".encode(Encoding::EUC_JP)
    File.basename(path).encoding.should == Encoding::EUC_JP
    File.basename(path, ".bar").encoding.should == Encoding::EUC_JP
    File.basename(path, ".bar".encode(Encoding::EUC_JP)).encoding.should == Encoding::EUC_JP
