    'haystack'.match(/(?<yellow>hay)/).names.all? do |e|
      e.should.instance_of?(String)
    end
