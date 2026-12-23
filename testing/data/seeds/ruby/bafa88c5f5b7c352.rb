          -> {
            "chilled".instance_variable_set(:@ivar, 42)
          }.should complain(/literal string will be frozen in the future/)
