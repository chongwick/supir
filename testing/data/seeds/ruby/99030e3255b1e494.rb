      [ ["hello",                         true],
        ["hello".encode('UTF-8'),         true],
        ["hello".dup.force_encoding('UTF-8'), true],
      ].should be_computed_by(:ascii_only?)
