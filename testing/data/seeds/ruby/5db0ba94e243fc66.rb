      f = -> *a, b { }

      -> {
        f.ruby2_keywords
      }.should complain(/Skipping set of ruby2_keywords flag for/)
