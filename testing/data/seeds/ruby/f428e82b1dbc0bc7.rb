    assert_equal '(?x-mi:[a&&[b]#])', /[a&&[b]#]/x.to_s
    assert_equal '(?x-mi:\\c#foo)', Regexp.new('\\c#foo', Regexp::EXTENDED).to_s
    assert_equal "(?x-mi:a(?-x:#)(?x:b#comment\nc))", Regexp.new("a(?-x:#)(?x:b#comment\nc)", Regexp::EXTENDED).to_s
    assert_equal "(?-mix:a(?x:b#comment\nc))", Regexp.new("a(?x:b#comment\nc)").to_s
