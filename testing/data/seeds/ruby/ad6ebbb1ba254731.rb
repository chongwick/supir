    nested_ary = [1, 2, []]
    nested_ary.freeze
    -> { nested_ary.flatten! }.should.raise(FrozenError)
