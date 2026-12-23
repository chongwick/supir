    chain = [1].to_enum + [2].to_enum
    meths = (chain.methods & [:feed, :next, :next_values, :peek, :peek_values])
    assert_equal(0, meths.size)
