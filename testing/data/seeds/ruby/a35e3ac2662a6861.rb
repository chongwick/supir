      warn_strict_unused_block = Warning[:strict_unused_block]
      Warning[:strict_unused_block] = false
      begin
        -> {
          Warning.warn("foo", category: :strict_unused_block)
        }.should_not complain
      ensure
        Warning[:strict_unused_block] = warn_strict_unused_block
      end
