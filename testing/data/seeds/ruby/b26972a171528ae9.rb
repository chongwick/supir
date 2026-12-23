    if_none_proc = -> { 5 }
    assert_equal(5, [].find(if_none_proc) { |_| false } )

    if_none_proc = -> {}
    if_none_proc.singleton_class.send(:private, :call)
    [].find(if_none_proc) { |_| false }

    if_none_proc = BasicObject.new
    def if_none_proc.call = 7
    assert_equal(7, [].find(if_none_proc) { } )
