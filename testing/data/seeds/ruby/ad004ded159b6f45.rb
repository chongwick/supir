      pat = "ア".encode Encoding::EUC_JP
      -> do
        "あれ".center 5, pat
      end.should.raise(Encoding::CompatibilityError)
