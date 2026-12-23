    backtrace = tap { break caller_locations(0) }
    assert_equal(__FILE__, backtrace[1].path) # not "<internal:kernel>"
    assert_equal("Kernel#tap", backtrace[1].label)
