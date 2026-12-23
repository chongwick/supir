    assert_equal(["1", "3"], [1, 2, 3].lazy.reject(&:even?).map(&:to_s).force)
    assert_raise(NoMethodError) do
      [1, 2, 3].lazy.map(&:undefined).map(&:to_s).force
    end
