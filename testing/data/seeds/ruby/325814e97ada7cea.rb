      -> {
        Time.new("2021-12-25 00:00:00.123456789876 +09:00", precision: "")
      }.should.raise(TypeError, "no implicit conversion of String into Integer")
