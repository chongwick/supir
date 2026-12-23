      warn_deprecated = Warning[:deprecated]
      begin
        Warning[:deprecated] = false
        Warning.should_not_receive(:warn)
        Kernel.warn("foo", category: :deprecated)
      ensure
        Warning[:deprecated] = warn_deprecated
      end
