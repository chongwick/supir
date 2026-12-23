    require 'objspace'
    set = Set.new(0..1000)
    big = ObjectSpace.memsize_of(set)

    ret_from_set = set ^ Set.new(0..999)
    assert_equal(Set[1000], ret_from_set)
    assert_operator(ObjectSpace.memsize_of(ret_from_set), :<, big / 10)

    ret_from_ary = set ^ (0..999).to_a
    assert_equal(Set[1000], ret_from_ary)
    assert_operator(ObjectSpace.memsize_of(ret_from_ary), :<, big / 10)
