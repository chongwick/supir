    dynamic = "this string is unique and frozen #{rand}".freeze
    assert_same dynamic, -dynamic
    assert_same dynamic, -dynamic.dup
