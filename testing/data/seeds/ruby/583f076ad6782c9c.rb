    assert_raise_with_message(NoMatchingPatternError, "{}: Array === {} does not return true") do
      {} => Array[a:]
      raise a # suppress "unused variable: a" warning
    end

    assert_raise_with_message(NoMatchingPatternError, "0: 0 does not respond to #deconstruct_keys") do
      0 => {a:}
      raise a # suppress "unused variable: a" warning
    end

    assert_raise_with_message(NoMatchingPatternKeyError, "{a: 0}: key not found: :aa") do
      {a: 0} => {aa:}
      raise aa # suppress "unused variable: aa" warning
    rescue NoMatchingPatternKeyError => e
      assert_equal({a: 0}, e.matchee)
      assert_equal(:aa, e.key)
      raise e
    end

    assert_raise_with_message(NoMatchingPatternKeyError, "{a: {b: 0}}: key not found: :bb") do
      {a: {b: 0}} => {a: {bb:}}
      raise bb # suppress "unused variable: bb" warning
    rescue NoMatchingPatternKeyError => e
      assert_equal({b: 0}, e.matchee)
      assert_equal(:bb, e.key)
      raise e
    end

    assert_raise_with_message(NoMatchingPatternError, "{a: 0}: 1 === 0 does not return true") do
      {a: 0} => {a: 1}
    end

    assert_raise_with_message(NoMatchingPatternError, "{a: 0}: {a: 0} is not empty") do
      {a: 0} => {}
    end

    assert_raise_with_message(NoMatchingPatternError, "[{a: 0}]: rest of {a: 0} is not empty") do
      [{a: 0}] => [{**nil}]
    end
