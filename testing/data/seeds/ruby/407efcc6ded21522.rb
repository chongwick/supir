    ec = Encoding::Converter.new("UTF-8", "EUC-JP")
    ret = ec.primitive_convert(nil, "", nil, 10)
    assert_equal(:finished, ret)
