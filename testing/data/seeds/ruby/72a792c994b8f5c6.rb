    a = "hello"
    a.freeze

    -> { a[0] = "bam" }.should.raise(FrozenError)
