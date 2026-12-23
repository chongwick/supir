    part = /"(?:[a#b])"/
    assert_equal '(?-mix:a(?-mix:"(?:[a#b])"))', /a#{part}/.to_s
