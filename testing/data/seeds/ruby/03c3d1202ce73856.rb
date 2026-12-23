    bytes = (0..255).to_a.pack("C*")
    upper_ascii = "A".ord.."Z".ord
    lower_ascii = "a".ord.."z".ord
    downcase_expected = (0..255).map {|byte| upper_ascii.cover?(byte) ? byte + 32 : byte }.pack("C*")
    upcase_expected = (0..255).map {|byte| lower_ascii.cover?(byte) ? byte - 32 : byte }.pack("C*")

    assert_equal Encoding::ASCII_8BIT, bytes.encoding
    assert_equal downcase_expected, bytes.downcase
    assert_equal downcase_expected, bytes.downcase(:fold)
    assert_equal upcase_expected, bytes.upcase

    downcased = bytes.dup
    assert_same downcased, downcased.downcase!
    assert_equal downcase_expected, downcased

    folded = bytes.dup
    assert_same folded, folded.downcase!(:fold)
    assert_equal downcase_expected, folded

    upcased = bytes.dup
    assert_same upcased, upcased.upcase!
    assert_equal upcase_expected, upcased
