    result = begin
      raise TypeError
    rescue TypeError, *[a: raise("late")]
      :rescued
    end
    assert_equal(:rescued, result)
