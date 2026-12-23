    visits = 0
    f = ->(x = (while visits.zero?
                  visits += 1
                  redo if visits == 1
                  next
                end)) { x }
    assert_nil(f.call)
    assert_equal(2, visits)
