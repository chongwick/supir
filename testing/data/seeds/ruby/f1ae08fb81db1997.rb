    c = "\x81\x30\x90\x32".force_encoding("GB18030")
    ["\\p{#{c}lnum}", "\\p{A#{c}num}", "[[:#{c}lnum:]]"].each do |pattern|
      assert_raise(RegexpError) { Regexp.new(pattern) }
    end
    assert_match(Regexp.new("\\p{ALNUM}".encode("GB18030")), "a".encode("GB18030"))
