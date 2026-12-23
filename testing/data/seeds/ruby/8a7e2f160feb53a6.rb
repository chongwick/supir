    char = "れ".encode Encoding::EUC_JP
    -> do
      "あれ".index char
    end.should.raise(Encoding::CompatibilityError)
