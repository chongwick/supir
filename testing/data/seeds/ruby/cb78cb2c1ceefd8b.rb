    kw = ->(**k) { k }
    builders = [
      ->(h) { {**h} },
      ->(h) { {**h, a: 1} },
      ->(h) { {**h, **h} },
      ->(h) { {**h, **nil} },
      ->(h) { {**nil, **h} },
      ->(h) { {**h, **nil, **h} },
      ->(h) { {b: 2, **h} },
      ->(h) { kw.(**h, a: 1) },
      ->(h) { kw.(**h, **nil) },
      ->(h) { kw.(**nil, **h) },
    ]

    builders.each do |build|
      result = build[Hash.new(5)]
      assert_nil(result.default)
      assert_nil(result[:missing])

      result = build[Hash.new { 7 }]
      assert_nil(result.default_proc)
      assert_nil(result.default)
      assert_nil(result[:missing])

      assert_not_predicate(build[{a: 1}.compare_by_identity], :compare_by_identity?)
      assert_instance_of(Hash, build[Class.new(Hash).new])
      assert_not_predicate(build[{a: 1}.freeze], :frozen?)
    end
