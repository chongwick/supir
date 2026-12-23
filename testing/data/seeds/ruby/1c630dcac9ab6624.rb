      symbol1 = "I:\t\xE2\x82\xACa\x06:\x06ET"
      symbol2 = "I:\t\xE2\x82\xACb\x06;\x06T"
      dump = "\x04\b[\a#{symbol1}#{symbol2}"
      value = Marshal.load(dump)
      value.map(&:encoding).should == [Encoding::UTF_8, Encoding::UTF_8]
      expected = [
        "€a".dup.force_encoding(Encoding::UTF_8).to_sym,
        "€b".dup.force_encoding(Encoding::UTF_8).to_sym
      ]
      value.should == expected

      value = Marshal.load("\x04\b[\b#{symbol1}#{symbol2};\x00")
      value.map(&:encoding).should == [Encoding::UTF_8, Encoding::UTF_8, Encoding::UTF_8]
      value.should == [*expected, expected[0]]
