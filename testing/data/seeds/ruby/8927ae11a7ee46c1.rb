    string = "안녕"
    assert_equal(["안"], string.byteslice(0,4).grapheme_clusters)
