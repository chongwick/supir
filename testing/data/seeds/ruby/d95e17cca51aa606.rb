    receiver = Class.new do
      def self.inspect
        'A' * 120
      end
    end

    error = assert_raise(NameError) do
      receiver::FOO
    end
    assert_match(/\Auninitialized constant #{'A' * 120}::FOO$/, error.message)
