      def m_that_does_not_use_block
        42
      end

      # ensure that warning is emitted
      -> { m_that_does_not_use_block { } }.should complain(verbose: true)

      warn_strict_unused_block = Warning[:strict_unused_block]
      Warning[:strict_unused_block] = false
      begin
        -> { m_that_does_not_use_block { } }.should_not complain(verbose: true)
      ensure
        Warning[:strict_unused_block] = warn_strict_unused_block
      end
