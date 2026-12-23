    re = Regexp.new "れ".encode(Encoding::EUC_JP)
    -> do
      "あれ".index re
    end.should.raise(Encoding::CompatibilityError, "incompatible encoding regexp match (EUC-JP regexp with UTF-8 string)")
