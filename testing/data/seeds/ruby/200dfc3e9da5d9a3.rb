      a = [1, 2, 3, 4, 5]
      a.pop(5).should_not.equal?(a)

      a = [1, 2, 3, 4, 5]
      a.pop(6).should_not.equal?(a)
