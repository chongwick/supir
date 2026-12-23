    r = Random.allocate.dup
    assert_not_equal([0, 0, 0], Array.new(3) { r.rand(0x100000000) })

    r = Random.new(0)
    r.send(:initialize_copy, Random.allocate)
    assert_not_equal([0, 0, 0], Array.new(3) { r.rand(0x100000000) })
