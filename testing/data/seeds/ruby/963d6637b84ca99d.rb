    now = Time.now
    now2 = nil
    now3 = nil
    assert_nothing_raised {
      now2 = now.getlocal
      now3 = now.getlocal(nil)
    }
    assert_equal now2, now3
    assert_equal now2.zone, now3.zone
