    a = []
    ('a'..'aaaa').step('a') { a << _1 }
    assert_equal(%w[a aa aaa aaaa], a)

    assert_kind_of(Enumerator, ('a'..'aaaa').step('a'))
    assert_equal(%w[a aa aaa aaaa], ('a'..'aaaa').step('a').to_a)

    a = []
    ('a'...'aaaa').step('a') { a << _1 }
    assert_equal(%w[a aa aaa], a)

    assert_kind_of(Enumerator, ('a'...'aaaa').step('a'))
    assert_equal(%w[a aa aaa], ('a'...'aaaa').step('a').to_a)

    # endless
    a = []
    ('a'...).step('a') { a << _1; break if a.size == 3 }
    assert_equal(%w[a aa aaa], a)

    assert_kind_of(Enumerator, ('a'...).step('a'))
    assert_equal(%w[a aa aaa], ('a'...).step('a').take(3))

    # beginless
    assert_raise(ArgumentError) { (...'aaa').step('a') {} }
    assert_raise(ArgumentError) { (...'aaa').step('a') }

    # step is not provided
    assert_raise(ArgumentError) { (Time.new(2022)...Time.new(2023)).step }

    # step is incompatible
    assert_raise(TypeError) { (Time.new(2022)...Time.new(2023)).step('a') {} }
    assert_raise(TypeError) { (Time.new(2022)...Time.new(2023)).step('a').to_a }

    # step is compatible, but shouldn't convert into numeric domain:
    a = []
    (Time.utc(2022, 2, 24)...).step(1) { a << _1; break if a.size == 2 }
    assert_equal([Time.utc(2022, 2, 24), Time.utc(2022, 2, 24, 0, 0, 1)], a)

    a = []
    (Time.utc(2022, 2, 24)...).step(1.0) { a << _1; break if a.size == 2 }
    assert_equal([Time.utc(2022, 2, 24), Time.utc(2022, 2, 24, 0, 0, 1)], a)

    a = []
    (Time.utc(2022, 2, 24)...).step(1r) { a << _1; break if a.size == 2 }
    assert_equal([Time.utc(2022, 2, 24), Time.utc(2022, 2, 24, 0, 0, 1)], a)

    # step decreases the value
    a = []
    (Time.utc(2022, 2, 24)...).step(-1) { a << _1; break if a.size == 2 }
    assert_equal([Time.utc(2022, 2, 24), Time.utc(2022, 2, 23, 23, 59, 59)], a)

    a = []
    (Time.utc(2022, 2, 24)...Time.utc(2022, 2, 23, 23, 59, 57)).step(-1) { a << _1 }
    assert_equal([Time.utc(2022, 2, 24), Time.utc(2022, 2, 23, 23, 59, 59),
                  Time.utc(2022, 2, 23, 23, 59, 58)], a)

    a = []
    (Time.utc(2022, 2, 24)..Time.utc(2022, 2, 23, 23, 59, 57)).step(-1) { a << _1 }
    assert_equal([Time.utc(2022, 2, 24), Time.utc(2022, 2, 23, 23, 59, 59),
                  Time.utc(2022, 2, 23, 23, 59, 58), Time.utc(2022, 2, 23, 23, 59, 57)], a)

    # step decreases, but the range is forward-directed:
    a = []
    (Time.utc(2022, 2, 24)...Time.utc(2022, 2, 24, 01, 01, 03)).step(-1) { a << _1 }
    assert_equal([], a)
