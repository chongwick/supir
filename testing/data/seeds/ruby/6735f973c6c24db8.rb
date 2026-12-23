    bug3539 = '[ruby-core:31048]'
    error = assert_raise(SyntaxError) {eval('/\x/', nil, bug3539)}
    assert_match(/invalid hex escape/, error.message)
    assert_equal(1, error.message.scan(/.*invalid .*escape.*/i).size, bug3539)

    str = "\x81".force_encoding(Encoding::Windows_31J)
    assert_raise(RegexpError) {Regexp.escape(str)}
    str = "\x00".force_encoding(Encoding::UTF_16BE)
    assert_raise(RegexpError) {Regexp.escape(str)}
