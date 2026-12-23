    a = [1,2,3,4].freeze
    -> {a[:foo] = 1}.should.raise(FrozenError)
    -> {a[:foo, :bar] = 1}.should.raise(FrozenError)
