    data = "\x04\x08u:\tTime\r\x20\x7c\x1e\xc0\x00\x00\x00\x00"
    assert_equal(Time.utc(2022, 4, 1), Marshal.load(data))
