    classes = []
    log = []
    begin
      raise TypeError
    rescue *classes, *[TypeError, log << :inner], log << :outer
    end
    assert_equal([:inner], log)
