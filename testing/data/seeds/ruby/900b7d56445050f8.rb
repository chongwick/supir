    str = 'проверка'
    broken_str = "\xDF".dup.force_encoding(Encoding::UTF_8)

    -> { str.split(broken_str) }.should.raise(ArgumentError)
