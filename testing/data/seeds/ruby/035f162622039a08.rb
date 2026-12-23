          -> {
            :chilled.to_s.instance_variable_set(:@ivar, 42)
          }.should complain(/string returned by :chilled\.to_s will be frozen in the future/)
