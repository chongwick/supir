    assert_kind_of MatchData, /(?<x>a)(?<x>aa)\k<x>/.match("aaaaa")
    assert_kind_of MatchData, /(?<x>a)(?<x>aa)\k<x>/.match("aaaa")
    assert_kind_of MatchData, /(?<x>a)(?<x>aa)\k<x>/.match("aaaab")
