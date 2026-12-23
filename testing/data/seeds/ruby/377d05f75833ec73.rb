      def m_that_does_not_use_block
        42
      end

      -> {
        m_that_does_not_use_block { }
      }.should complain(
        /#{__FILE__}:#{__LINE__ - 2}: warning: the block passed to 'm_that_does_not_use_block' defined at #{__FILE__}:#{__LINE__ - 7} may be ignored/,
        verbose: true)
