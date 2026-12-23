      [ ["\u{6666}",                          false],
        ["hello, \u{6666}",                   false],
        ["\u{6666}".encode('UTF-8'),          false],
        ["\u{6666}".dup.force_encoding('UTF-8'),  false],
      ].should be_computed_by(:ascii_only?)
