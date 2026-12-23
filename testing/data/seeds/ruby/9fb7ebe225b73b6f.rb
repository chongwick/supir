    bug20295 = '[ruby-core:116913] [Bug #20295]'

    assert_syntax_error("/[/=~s", /premature end of char-class/, bug20295)
    assert_syntax_error("/(?<>)/=~s", /group name is empty/, bug20295)
    assert_syntax_error("/(?<a>[)/=~s", /premature end of char-class/, bug20295)
