    pat = "ア".encode Encoding::EUC_JP
    -> do
      "あれ".include?(pat)
    end.should.raise(Encoding::CompatibilityError)
