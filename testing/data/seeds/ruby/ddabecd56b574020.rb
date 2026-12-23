    mesg = /void value expression/
    assert_syntax_error("class << (return); end", mesg)
