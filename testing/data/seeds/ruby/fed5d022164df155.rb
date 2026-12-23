    str = "あれ"
    rep = "が".encode Encoding::EUC_JP
    -> { str[0] = rep }.should.raise(Encoding::CompatibilityError)
