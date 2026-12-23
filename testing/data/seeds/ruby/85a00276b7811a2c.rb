    [10, 1023, 1024, 2000].each do |n|
      IO.pipe do |r, w|
        assert_predicate(w, :sync)
        w.write(*(["a"] * n))
        assert_equal("a" * n, r.read_nonblock(n),
                     "sync write with #{n} arguments was not flushed")
      end
    end
