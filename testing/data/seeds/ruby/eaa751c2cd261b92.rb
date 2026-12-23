    def m(a:)
      a
    end

    -> { m(b: 1) }.should.raise(ArgumentError, /missing keyword: :a/)
