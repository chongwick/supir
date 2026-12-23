    e = Ractor::Error.new("boom")
    assert_equal "boom (Ractor::Error)", e.detailed_message(highlight: false)
    assert_match(/boom/, e.detailed_message(highlight: true))
