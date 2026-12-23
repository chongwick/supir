    ary = (0..10).to_a
    assert_raise(NoMethodError) {
      ary.sample(random: Object.new)
    }
