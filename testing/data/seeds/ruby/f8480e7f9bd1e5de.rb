    str = "J"
    /\c#{str}/.to_s.should.include?('{str}')
