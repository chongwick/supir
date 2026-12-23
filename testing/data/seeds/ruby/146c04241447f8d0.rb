      a = [1, 2, 3, 4, 5]
      a.shift(5).should_not.equal?(a)

      a = [1, 2, 3, 4, 5]
      a.shift(6).should_not.equal?(a)
