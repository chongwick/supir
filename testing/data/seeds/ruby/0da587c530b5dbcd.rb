    bug12204 = '[ruby-core:74478] [Bug #12204] GREEK CAPITAL RHO and SIGMA'
    assert_equal("\u03A3", "\u03A1".succ, bug12204)
