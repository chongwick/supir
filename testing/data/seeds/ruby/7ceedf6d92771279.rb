      -> {
        Time.new("021-12-25 00:00:00.123456 +09:00")
      }.should.raise(ArgumentError, /year must be 4 or more digits: 021|can't parse:/)

      -> {
        Time.new("2020-012-25 00:56:17 +0900")
      }.should.raise(ArgumentError, /\Atwo digits mon is expected after [`']-': -012-25 00:\z|can't parse:/)

      -> {
        Time.new("2020-2-25 00:56:17 +0900")
      }.should.raise(ArgumentError, /\Atwo digits mon is expected after [`']-': -2-25 00:56\z|can't parse:/)

      -> {
        Time.new("2020-12-215 00:56:17 +0900")
      }.should.raise(ArgumentError, /\Atwo digits mday is expected after [`']-': -215 00:56:\z|can't parse:/)

      -> {
        Time.new("2020-12-25 000:56:17 +0900")
      }.should.raise(ArgumentError, /two digits hour is expected:  000:56:17 |can't parse:/)

      -> {
        Time.new("2020-12-25 0:56:17 +0900")
      }.should.raise(ArgumentError, /two digits hour is expected:  0:56:17 \+0|can't parse:/)

      -> {
        Time.new("2020-12-25 00:516:17 +0900")
      }.should.raise(ArgumentError, /\Atwo digits min is expected after [`']:': :516:17 \+09\z|can't parse:/)

      -> {
        Time.new("2020-12-25 00:6:17 +0900")
      }.should.raise(ArgumentError, /\Atwo digits min is expected after [`']:': :6:17 \+0900\z|can't parse:/)

      -> {
        Time.new("2020-12-25 00:56:137 +0900")
      }.should.raise(ArgumentError, /\Atwo digits sec is expected after [`']:': :137 \+0900\z|can't parse:/)

      -> {
        Time.new("2020-12-25 00:56:7 +0900")
      }.should.raise(ArgumentError, /\Atwo digits sec is expected after [`']:': :7 \+0900\z|can't parse:/)

      -> {
        Time.new("2020-12-25 00:56. +0900")
      }.should.raise(ArgumentError, /fraction min is not supported: 00:56\.|can't parse:/)

      -> {
        Time.new("2020-12-25 00. +0900")
      }.should.raise(ArgumentError, /fraction hour is not supported: 00\.|can't parse:/)
