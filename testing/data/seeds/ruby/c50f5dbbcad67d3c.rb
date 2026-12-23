    result = ["a"].inject("ng") {|x,y| break "ok"}
    assert_equal("ok", result)
