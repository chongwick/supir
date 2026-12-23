    feature = '[ruby-core:46320] [Feature #6721]'
    object = Object.new
    assert_same(self, object.yield_self {self}, feature)
    assert_same(object, object.yield_self {|x| break x}, feature)
    enum = object.yield_self
    assert_instance_of(Enumerator, enum)
    assert_equal(1, enum.size)
