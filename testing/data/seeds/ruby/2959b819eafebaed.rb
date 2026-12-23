    bug10598 = '[ruby-core:66835] [Bug #10598]'
    encs = [Encoding::UTF_16, Encoding::UTF_32].find_all {|enc|
      "abcd".force_encoding(enc).ascii_only?
    }
    assert_empty(encs, bug10598)
