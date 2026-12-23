          -> {
            "chilled".singleton_class
          }.should complain(/literal string will be frozen in the future/)
