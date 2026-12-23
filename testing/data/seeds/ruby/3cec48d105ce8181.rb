begin
    BasicObject.class_eval do
      def a
        defined?(super)
      end
    end

    assert_nil(a)
  ensure
    BasicObject.class_eval do
      undef_method :a if defined?(a)
    end
end
