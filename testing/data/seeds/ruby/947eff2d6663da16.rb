    ten = "0123456789"
    hundred = ten * 10
    str = "#{hundred}\0#{hundred}".freeze

    require 'objspace'

    substr = str.byteslice(0, hundred.bytesize)
    assert_equal hundred, substr
    assert_include ObjectSpace.dump(substr), ' "shared":true,'

    # Larger terminator
    substr.force_encoding(Encoding::UTF_16BE)
    assert_equal hundred.dup.force_encoding(Encoding::UTF_16BE), substr
    refute_includes ObjectSpace.dump(substr), ' "shared":true,'

    substr = str.byteslice(0, hundred.bytesize + 1)
    assert_equal hundred + "\0", substr
    refute_includes ObjectSpace.dump(substr), ' "shared":true,'
