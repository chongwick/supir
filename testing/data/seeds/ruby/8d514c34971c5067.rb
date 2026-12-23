$stderr = STDOUT
begin
  eval %q{
    class Object
      def yield_eigenclass
        class << self
          yield self
        end
      end
    end
  }
rescue SyntaxError => e
  e.message
end
