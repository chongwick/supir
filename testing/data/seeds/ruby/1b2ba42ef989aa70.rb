    assert_equal("1", Thread.new(1, :to_s, &:send).value)
    assert_equal("1", Thread.new(1, :to_s, &:__send__).value)
    assert_equal("1", Thread.new(1, :to_s, &:public_send).value)
    assert_equal("1", Fiber.new(&:send).resume(1, :to_s))
