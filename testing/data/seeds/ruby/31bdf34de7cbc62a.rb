      warn_experimental = Warning[:experimental]
      begin
        Warning[:experimental] = false
        Warning.should_not_receive(:warn)
        Kernel.warn("foo", category: :experimental)
      ensure
        Warning[:experimental] = warn_experimental
      end
