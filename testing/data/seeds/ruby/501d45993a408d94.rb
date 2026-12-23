    a = []
    ('a'..'g').step(2) { a << _1 }
    assert_equal(%w[a c e g], a)

    assert_kind_of(Enumerator, ('a'..'g').step(2))
    assert_equal(%w[a c e g], ('a'..'g').step(2).to_a)

    a = []
    ('a'...'g').step(2) { a << _1 }
    assert_equal(%w[a c e], a)

    assert_kind_of(Enumerator, ('a'...'g').step(2))
    assert_equal(%w[a c e], ('a'...'g').step(2).to_a)

    # endless
    a = []
    ('a'...).step(2) { a << _1; break if a.size == 3 }
    assert_equal(%w[a c e], a)

    assert_kind_of(Enumerator, ('a'...).step(2))
    assert_equal(%w[a c e], ('a'...).step(2).take(3))

    # beginless
    assert_raise(ArgumentError) { (...'g').step(2) {} }
    assert_raise(ArgumentError) { (...'g').step(2) }

    # step is not provided
    a = []
    ('a'..'d').step { a << _1 }
    assert_equal(%w[a b c d], a)

    assert_kind_of(Enumerator, ('a'..'d').step)
    assert_equal(%w[a b c d], ('a'..'d').step.to_a)

    a = []
    ('a'...'d').step { a << _1 }
    assert_equal(%w[a b c], a)

    assert_kind_of(Enumerator, ('a'...'d').step)
    assert_equal(%w[a b c], ('a'...'d').step.to_a)

    # endless
    a = []
    ('a'...).step { a << _1; break if a.size == 3 }
    assert_equal(%w[a b c], a)

    assert_kind_of(Enumerator, ('a'...).step)
    assert_equal(%w[a b c], ('a'...).step.take(3))

    # non-positive step
    assert_raise(ArgumentError) { ('a'..'e').step(-1) {} }
    assert_raise(ArgumentError) { ('a'..'e').step(0) {} }
    assert_raise(ArgumentError) { ('a'..).step(-1).first(3) }
    assert_raise(ArgumentError) { ('a'..).step(0).first(3) }
