      [ ["\u{6666}".dup.force_encoding(Encoding::US_ASCII),         false],
        ["hello, \u{6666}".dup.force_encoding(Encoding::US_ASCII),  false],
      ].should be_computed_by(:ascii_only?)
