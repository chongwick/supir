    options = {:capture=>/\d+/}
    assert_equal("with options #{options.inspect}", sprintf("with options %p" % options))
