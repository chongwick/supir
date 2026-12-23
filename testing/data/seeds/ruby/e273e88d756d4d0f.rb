    assert_equal([nil], "\xFF".unpack("R"))
    assert_nil("\xFF".unpack1("R"))
    assert_equal([nil], "\xFF".unpack("r"))
    assert_nil("\xFF".unpack1("r"))

    bytes = [256].pack("r")
    assert_equal([256, nil, nil, nil], (bytes + "\xFF").unpack("rrrr"))

    bytes = [256].pack("R")
    assert_equal([256, nil, nil, nil], (bytes + "\xFF").unpack("RRRR"))

    assert_equal([], "\xFF".unpack("R*"))
    assert_equal([], "\xFF".unpack("r*"))
