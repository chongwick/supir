    inf = 1.0 / 0.0
    assert_equal("Inf", sprintf("%f", inf))
    assert_equal("Inf", sprintf("%-f", inf))
    assert_equal("+Inf", sprintf("%+f", inf))

    assert_equal(" Inf", sprintf("% f", inf))
    assert_equal(" Inf", sprintf("%- f", inf))
    assert_equal("+Inf", sprintf("%+ f", inf))

    assert_equal(" Inf", sprintf("% 0f", inf))
    assert_equal(" Inf", sprintf("%- 0f", inf))
    assert_equal("+Inf", sprintf("%+ 0f", inf))

    assert_equal("Inf", sprintf("%3f", inf))
    assert_equal("Inf", sprintf("%-3f", inf))
    assert_equal("+Inf", sprintf("%+3f", inf))

    assert_equal(" Inf", sprintf("% 3f", inf))
    assert_equal(" Inf", sprintf("%- 3f", inf))
    assert_equal("+Inf", sprintf("%+ 3f", inf))

    assert_equal(" Inf", sprintf("% 03f", inf))
    assert_equal(" Inf", sprintf("%- 03f", inf))
    assert_equal("+Inf", sprintf("%+ 03f", inf))

    assert_equal("     Inf", sprintf("%8f", inf))
    assert_equal("Inf     ", sprintf("%-8f", inf))
    assert_equal("    +Inf", sprintf("%+8f", inf))

    assert_equal("     Inf", sprintf("%08f", inf))
    assert_equal("Inf     ", sprintf("%-08f", inf))
    assert_equal("    +Inf", sprintf("%+08f", inf))

    assert_equal("     Inf", sprintf("% 8f", inf))
    assert_equal(" Inf    ", sprintf("%- 8f", inf))
    assert_equal("    +Inf", sprintf("%+ 8f", inf))

    assert_equal("     Inf", sprintf("% 08f", inf))
    assert_equal(" Inf    ", sprintf("%- 08f", inf))
    assert_equal("    +Inf", sprintf("%+ 08f", inf))

    assert_equal("-Inf", sprintf("%f", -inf))
    assert_equal("-Inf", sprintf("%-f", -inf))
    assert_equal("-Inf", sprintf("%+f", -inf))

    assert_equal("-Inf", sprintf("% f", -inf))
    assert_equal("-Inf", sprintf("%- f", -inf))
    assert_equal("-Inf", sprintf("%+ f", -inf))

    assert_equal("-Inf", sprintf("% 0f", -inf))
    assert_equal("-Inf", sprintf("%- 0f", -inf))
    assert_equal("-Inf", sprintf("%+ 0f", -inf))

    assert_equal("-Inf", sprintf("%4f", -inf))
    assert_equal("-Inf", sprintf("%-4f", -inf))
    assert_equal("-Inf", sprintf("%+4f", -inf))

    assert_equal("-Inf", sprintf("% 4f", -inf))
    assert_equal("-Inf", sprintf("%- 4f", -inf))
    assert_equal("-Inf", sprintf("%+ 4f", -inf))

    assert_equal("-Inf", sprintf("% 04f", -inf))
    assert_equal("-Inf", sprintf("%- 04f", -inf))
    assert_equal("-Inf", sprintf("%+ 04f", -inf))

    assert_equal("    -Inf", sprintf("%8f", -inf))
    assert_equal("-Inf    ", sprintf("%-8f", -inf))
    assert_equal("    -Inf", sprintf("%+8f", -inf))

    assert_equal("    -Inf", sprintf("%08f", -inf))
    assert_equal("-Inf    ", sprintf("%-08f", -inf))
    assert_equal("    -Inf", sprintf("%+08f", -inf))

    assert_equal("    -Inf", sprintf("% 8f", -inf))
    assert_equal("-Inf    ", sprintf("%- 8f", -inf))
    assert_equal("    -Inf", sprintf("%+ 8f", -inf))

    assert_equal("    -Inf", sprintf("% 08f", -inf))
    assert_equal("-Inf    ", sprintf("%- 08f", -inf))
    assert_equal("    -Inf", sprintf("%+ 08f", -inf))
    assert_equal('..f00000000',
      sprintf("%x", -2**32), '[ruby-dev:32351]')
    assert_equal("..101111111111111111111111111111111",
      sprintf("%b", -2147483649), '[ruby-dev:32365]')
    assert_equal(" Inf", sprintf("% e", inf), '[ruby-dev:34002]')
