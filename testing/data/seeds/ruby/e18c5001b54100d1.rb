    [
      ["\x00", 0],
      ["\x7f", 0x7f],
      ["\u0080", 0x80],
      ["\u07ff", 0x7ff],
      ["\u0800", 0x800],
      ["\ud7ff", 0xd7ff],
      ["\xed\xa0\x80\xed\xb0\x80", 0x10000],
      ["\xed\xaf\xbf\xed\xbf\xbf", 0x10ffff],
      ["\xee\x80\x80", 0xe000],
      ["\xef\xbf\xbf", 0xffff],
    ].each do |chr, ord|
      chr.force_encoding("cesu-8")
      assert_equal ord, chr.ord
      assert_equal chr, ord.chr("cesu-8")
    end
