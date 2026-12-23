    src = "\u8868#comment".encode(Encoding::Windows_31J)
    assert_equal "(?x-mi:\u8868#comment\n)".encode(src.encoding), Regexp.new(src, Regexp::EXTENDED).to_s
    assert_equal "(?x-mi:a#comment\nb)", Regexp.new("a#comment\nb", Regexp::EXTENDED).to_s
