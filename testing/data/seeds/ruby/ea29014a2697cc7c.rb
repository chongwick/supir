    buffer = IO::Buffer.new(32)

    # Test unsigned 128-bit integers
    test_values_u128 = [
      0,
      1,
      2**64 - 1,
      2**64,
      2**127 - 1,
      2**128 - 1,
    ]

    test_values_u128.each do |value|
      buffer.set_value(:u128, 0, value)
      assert_equal value, buffer.get_value(:u128, 0), "u128: #{value}"

      buffer.set_value(:U128, 0, value)
      assert_equal value, buffer.get_value(:U128, 0), "U128: #{value}"
    end

    # Test signed 128-bit integers
    test_values_s128 = [
      -2**127,
      -2**63 - 1,
      -1,
      0,
      1,
      2**63,
      2**127 - 1,
    ]

    test_values_s128.each do |value|
      buffer.set_value(:s128, 0, value)
      assert_equal value, buffer.get_value(:s128, 0), "s128: #{value}"

      buffer.set_value(:S128, 0, value)
      assert_equal value, buffer.get_value(:S128, 0), "S128: #{value}"
    end

    # Test size_of
    assert_equal 16, IO::Buffer.size_of(:u128)
    assert_equal 16, IO::Buffer.size_of(:U128)
    assert_equal 16, IO::Buffer.size_of(:s128)
    assert_equal 16, IO::Buffer.size_of(:S128)
    assert_equal 32, IO::Buffer.size_of([:u128, :u128])
