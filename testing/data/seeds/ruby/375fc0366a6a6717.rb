      def m_with_block_parameter(&block)
        42
      end

      -> { m_with_block_parameter { } }.should_not complain(verbose: true)
