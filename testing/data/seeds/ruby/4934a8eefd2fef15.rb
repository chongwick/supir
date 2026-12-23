    klass = Class.new do
      include Enumerable
      def each
        %w(bar baz).each{|e| yield e}
      end
    end
    svars = []
    klass.new.grep(/(b.)/) { svars << $1 }
    assert_equal(["ba", "ba"], svars)
