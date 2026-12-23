      def m_with_yield
        yield 42
      end

      -> { m_with_yield { } }.should_not complain(verbose: true)
