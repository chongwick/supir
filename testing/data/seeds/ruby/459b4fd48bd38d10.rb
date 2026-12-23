begin
    deprecated = Warning[:deprecated]
    Warning[:deprecated] = false

    String.class_eval <<~RUBY, __FILE__, __LINE__ + 1
      def setivar!
        @ivar = 42
        @ivar
      end
    RUBY
    chilled_string = eval('"chilled"')
    begin
      assert_equal 42, chilled_string.setivar!
    ensure
      String.undef_method(:setivar!)
    end
  ensure
    Warning[:deprecated] = deprecated
end
