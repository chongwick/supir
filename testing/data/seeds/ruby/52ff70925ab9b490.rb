    eval(%q(# encoding: iso8859-11
      [*(0xa0..0xda), *(0xdf..0xfb)].each do |c|
        c1 = c.chr("iso8859-11")
        assert_match(/^(#{ c1 })\1$/i, c1 * 2)
      end
    ))
