    eval(%q(# encoding: iso8859-6
      [0xa4, 0xac, 0xbb, 0xbf, *(0xc1..0xda), *(0xe0..0xf2)].each do |c|
        c1 = c.chr("iso8859-6")
        assert_match(/^(#{ c1 })\1$/i, c1 * 2)
      end
    ))
