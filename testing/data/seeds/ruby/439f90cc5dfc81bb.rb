    str = "あれ"
    rep = "が".encode Encoding::EUC_JP
    -> { str[0, 1] = rep }.should.raise(Encoding::CompatibilityError)
