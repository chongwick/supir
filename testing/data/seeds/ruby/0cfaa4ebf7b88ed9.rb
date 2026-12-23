    assert_equal "(?xa-mi:a#comment\n)", /(?ax)a#comment/.to_s
    assert_equal "(?xd-mi:a#comment\n)", /(?dx)a#comment/.to_s
    assert_equal "(?xu-mi:a#comment\n)", /(?ux)a#comment/.to_s
    assert_equal "(?a-mix:a#comment)", /(?a-x)a#comment/x.to_s
    assert_equal "(?d-mix:a#comment)", /(?d-x)a#comment/x.to_s
    assert_equal "(?u-mix:a#comment)", /(?u-x)a#comment/x.to_s
    assert_equal '(?u-mix:\\w+)', /(?adu)\w+/.to_s

    re = /(?a:foo)|[[:alpha:]]/
    assert_equal '(?-mix:(?a:foo)|[[:alpha:]])', re.to_s
    assert_match Regexp.new(re.to_s), "\u00e9"
