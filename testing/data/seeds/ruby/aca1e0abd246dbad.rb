    c = Class.new(Set) do
      def add(o)
        super
        super(o+1)
      end
    end
    assert_equal([1, 2], c.new([1]).to_a)
