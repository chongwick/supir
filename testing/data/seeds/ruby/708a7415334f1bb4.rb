      def m_with_block_given
        block_given?
      end

      -> {
        m_with_block_given { }
      }.should complain(
        /#{__FILE__}:#{__LINE__ - 2}: warning: the block passed to 'm_with_block_given' defined at #{__FILE__}:#{__LINE__ - 7} may be ignored/,
        verbose: true)
