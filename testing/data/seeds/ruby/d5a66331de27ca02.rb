    bug19281 = '[ruby-core:111499] [Bug #19281]'
    assert_valid_syntax('p (1;2),(3),(4)', bug19281)
    assert_valid_syntax('p (;),(),()', bug19281)
    assert_valid_syntax('a.b (1;2),(3),(4)', bug19281)
    assert_valid_syntax('a.b (;),(),()', bug19281)
