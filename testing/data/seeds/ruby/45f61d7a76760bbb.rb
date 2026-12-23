    def m(a:, b:, c:)
      [a, b, c]
    end

    -> { m(a: 1, b: 2) }.should.raise(ArgumentError, /missing keyword: :c/)
    -> { m() }.should.raise(ArgumentError, /missing keywords: :a, :b, :c/)
