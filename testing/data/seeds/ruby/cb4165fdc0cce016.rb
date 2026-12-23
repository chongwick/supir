      def m_that_does_not_use_block
        42
      end

      warn_strict_unused_block = Warning[:strict_unused_block]
      Warning[:strict_unused_block] = true
      begin
        -> {
          m_that_does_not_use_block { }
      }.should complain(/the block passed to 'm_that_does_not_use_block' defined at .+ may be ignored/)
      ensure
        Warning[:strict_unused_block] = warn_strict_unused_block
      end
