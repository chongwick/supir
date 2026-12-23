    str = "hello"
    str.rpartition("/no_match/").last.should_not.equal?(str)
