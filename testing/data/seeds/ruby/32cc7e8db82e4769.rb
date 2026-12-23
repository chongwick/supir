      warn_strict_unused_block = Warning[:strict_unused_block]
      Warning[:strict_unused_block] = true
      begin
        -> {
          Warning.warn("foo", category: :strict_unused_block)
        }.should complain("foo")
      ensure
        Warning[:strict_unused_block] = warn_strict_unused_block
      end
