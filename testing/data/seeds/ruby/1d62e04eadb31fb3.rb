    re = Regexp.new("\u2018hello\u2019".encode("UTF-8"))
    str = "".encode("US-ASCII")

    assert_nothing_raised do
      str.match?(re)
      str.match?(Regexp.new(re))
    end
