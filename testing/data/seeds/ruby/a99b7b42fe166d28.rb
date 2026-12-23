    eval(%q(# encoding: iso8859-8
      [0xa0, *(0xa2..0xbe), *(0xdf..0xfa), 0xfc, 0xfd].each do |c|
        c1 = c.chr("iso8859-8")
        assert_match(/^(#{ c1 })\1$/i, c1 * 2)
      end
    ))
