    char = "れ".encode Encoding::EUC_JP
    -> do
      "あれ".byteindex(char)
    end.should.raise(Encoding::CompatibilityError)
