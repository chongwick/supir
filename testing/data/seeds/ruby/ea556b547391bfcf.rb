    assert_match(/\A10{120}\.0+\z/, sprintf("%f", 100**60))
    assert_match(/\A10{180}\.0+\z/, sprintf("%f", 1000**60))
