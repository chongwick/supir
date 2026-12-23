    class_name = 'ExceptionSpecs::A' + 'a'*100

    begin
      eval <<~RUBY
        class #{class_name}
        end

        obj = #{class_name}.new
        obj.foo
      RUBY
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for an instance of #{class_name}\Z/
    end
