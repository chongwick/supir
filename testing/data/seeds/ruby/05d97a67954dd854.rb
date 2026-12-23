      def m_with_anonymous_block_parameter(&)
        42
      end

      -> { m_with_anonymous_block_parameter { } }.should_not complain(verbose: true)
