    nan = 0.0 / 0.0
    assert_equal("NaN", sprintf("%f", nan))
    assert_equal("NaN", sprintf("%-f", nan))
    assert_equal("+NaN", sprintf("%+f", nan))

    assert_equal("NaN", sprintf("%3f", nan))
    assert_equal("NaN", sprintf("%-3f", nan))
    assert_equal("+NaN", sprintf("%+3f", nan))

    assert_equal(" NaN", sprintf("% 3f", nan))
    assert_equal(" NaN", sprintf("%- 3f", nan))
    assert_equal("+NaN", sprintf("%+ 3f", nan))

    assert_equal(" NaN", sprintf("% 03f", nan))
    assert_equal(" NaN", sprintf("%- 03f", nan))
    assert_equal("+NaN", sprintf("%+ 03f", nan))

    assert_equal("     NaN", sprintf("%8f", nan))
    assert_equal("NaN     ", sprintf("%-8f", nan))
    assert_equal("    +NaN", sprintf("%+8f", nan))

    assert_equal("     NaN", sprintf("%08f", nan))
    assert_equal("NaN     ", sprintf("%-08f", nan))
    assert_equal("    +NaN", sprintf("%+08f", nan))

    assert_equal("     NaN", sprintf("% 8f", nan))
    assert_equal(" NaN    ", sprintf("%- 8f", nan))
    assert_equal("    +NaN", sprintf("%+ 8f", nan))

    assert_equal("     NaN", sprintf("% 08f", nan))
    assert_equal(" NaN    ", sprintf("%- 08f", nan))
    assert_equal("    +NaN", sprintf("%+ 08f", nan))
