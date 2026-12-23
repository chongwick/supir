    str = ("abc\u3042".b << "\xE3\x80".b).force_encoding('UTF-8')
    assert_raise(RuntimeError) {str.scrub{|_| str << "1234567890"; "?" }}

    str = "\x00\xD8\x42\x30".force_encoding(Encoding::UTF_16LE)
    assert_raise(RuntimeError) do
      str.scrub do |_|
        str << "1\x002\x00".force_encoding('UTF-16LE')
        "?\x00".force_encoding('UTF-16LE')
      end
    end
