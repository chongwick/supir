    values = []
    log = []
    case
    when *values, *[true, log << :inner], log << :outer
    end
    assert_equal([:inner], log)

    log.clear
    case 1
    when 0, *[1, log << :inner], log << :outer
    end
    assert_equal([:inner], log)
