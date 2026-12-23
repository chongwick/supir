    chars = (0...9999).map {|i| (0x4e00 + 2 * i).chr("UTF-8") }.join
    cc = "[[:^ascii:][^#{chars}]&&[^\u9fff]&&x]"
    assert_raise(RegexpError) { Regexp.new(cc, Regexp::IGNORECASE) }
    assert_raise(RegexpError) { Regexp.new("[x&&#{cc}]", Regexp::IGNORECASE) }
    assert_raise(RegexpError) { Regexp.new(cc.encode("UTF-16LE"), Regexp::IGNORECASE) }
