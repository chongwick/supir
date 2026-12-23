    Enumerator.product([:to_i, :to_f, :to_r].repeated_permutation(2), [1, 10], [5, 5.5], [true, false]) do |(m1, m2), beg, ende, exclude_end|
      r = Range.new(beg.send(m1), ende.send(m2), exclude_end)
      iterable = true
      yielded = []
      begin
        r.each { yielded << _1 }
      rescue TypeError
        iterable = false
      end

      if iterable
        assert_equal(yielded.size, r.size, "failed on #{r}")
        assert_equal(yielded.size, r.each.size, "failed on #{r}")
      else
        assert_raise(TypeError, "failed on #{r}") { r.size }
        assert_raise(TypeError, "failed on #{r}") { r.each.size }
      end
    end

    assert_nil ("a"..."z").size

    assert_equal Float::INFINITY, (1..).size
    assert_raise(TypeError) { (1.0..).size }
    assert_raise(TypeError) { (1r..).size }
    assert_nil ("a"..).size

    assert_raise(TypeError) { (..1).size }
    assert_raise(TypeError) { (..1.0).size }
    assert_raise(TypeError) { (..1r).size }
    assert_raise(TypeError) { (..'z').size }

    assert_raise(TypeError) { (nil...nil).size }
