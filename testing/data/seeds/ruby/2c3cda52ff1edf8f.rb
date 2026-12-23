      def m_that_does_not_use_block
        42
      end

      def call_m_that_does_not_use_block
        m_that_does_not_use_block {}
      end

      -> {
        m_that_does_not_use_block { }
      }.should complain(/the block passed to 'm_that_does_not_use_block' defined at .+ may be ignored/, verbose: true)

      -> {
        m_that_does_not_use_block { }
      }.should_not complain(verbose: true)
