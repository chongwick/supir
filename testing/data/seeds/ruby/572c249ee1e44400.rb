    encs = [Encoding::UTF_16, Encoding::UTF_32].find_all {|enc|
      !(+"abcd").encode!(enc).force_encoding(enc).valid_encoding?
    }
    assert_empty(encs)
