    bug3921 = '[ruby-dev:42350]'
    ok = false
    func = lambda{|e, f, l, i, b, k|
      # In parallel testing, unexpected events like IO operations may be traced,
      # so we filter out events here.
      next unless f == __FILE__
      set_trace_func(nil)
      ok = eval("self", b)
    }

    set_trace_func(func)
    assert_equal(self, ok, bug3921)
