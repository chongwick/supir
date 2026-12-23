    assert_equal(2, 2.6.floor)
    assert_equal(-3, (-2.6).floor)
    assert_equal(3, 2.6.ceil)
    assert_equal(-2, (-2.6).ceil)
    assert_equal(2, 2.6.truncate)
    assert_equal(-2, (-2.6).truncate)
    assert_equal(3, 2.6.round)
    assert_equal(-2, (-2.4).truncate)
    assert_in_delta(13.4 % 1, 0.4, 0.0001)
    assert_equal(36893488147419111424,
                 36893488147419107329.0.to_i)
    assert_equal(1185151044158398820374743613440,
                 1.1851510441583988e+30.to_i)
