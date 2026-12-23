      def foo
        begin
          raise "oops"
        ensure
          return caller(0, 2) # rubocop:disable Lint/EnsureReturn
        end
      end
      line = __LINE__
      foo[0].should =~ /#{__FILE__}:#{line-3}:in 'foo'/
      foo[1].should =~ /#{__FILE__}:#{line+2}:in 'block/
