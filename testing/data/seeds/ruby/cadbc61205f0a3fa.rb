    class << (enum = Object.new)
      include Enumerable
      def each
        yield 3
        yield nil
        yield 7
        yield 9
        yield nil
      end
    end

    assert_equal([3, 7, 9], enum.compact)
