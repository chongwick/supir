          -> {
            :chilled.to_s.singleton_class
          }.should complain(/string returned by :chilled\.to_s will be frozen in the future/)
