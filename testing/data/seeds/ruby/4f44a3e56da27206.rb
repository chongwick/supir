    assert_equal("TestBacktrace##{__method__}", caller_locations(0, 1)[0].label)
    loc, = tap {break caller_locations(0, 1)}
    assert_equal("block in TestBacktrace##{__method__}", loc.label)
    begin
      raise
    rescue
      assert_equal("TestBacktrace##{__method__}", caller_locations(0, 1)[0].label)
    end
